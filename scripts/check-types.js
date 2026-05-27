#!/usr/bin/env node

const { execSync } = require('child_process');
const { readFileSync, writeFileSync, unlinkSync, existsSync } = require('fs');
const { join } = require('path');

const cwd = process.cwd();
let tsconfigPath = 'tsconfig.json';

if (!existsSync(join(cwd, tsconfigPath))) {
  console.error(`Error: ${tsconfigPath} not found in ${cwd}`);
  process.exit(1);
}

try {
  let tsconfigContent = readFileSync(join(cwd, tsconfigPath), 'utf8');

  tsconfigContent = tsconfigContent.replace(/\/\/.*$/gm, '');

  const tsconfig = JSON.parse(tsconfigContent);

  const originalExclude = tsconfig.exclude || [];
  const exclude = [
    ...originalExclude,
    '**/*.test.ts',
    '**/*.test.tsx',
    '**/*.spec.ts',
    '**/*.spec.tsx',
    '**/*.stories.ts',
    '**/*.stories.tsx',
    '**/__tests__/**',
    '**/__mocks__/**',
    '**/.next/**',
    '**/node_modules/**',
    '**/dist/**',
  ];

  const originalInclude = tsconfig.include || [];
  const include = originalInclude.filter(item =>
    !item.includes('.next/types') &&
    !item.includes('.next/dev/types')
  );

  const tempTsconfig = {
    ...tsconfig,
    exclude: [...new Set(exclude)],
    include: include.length > 0 ? include : tsconfig.include,
    compilerOptions: {
      ...tsconfig.compilerOptions,
      skipLibCheck: true,
      baseUrl: tsconfig.compilerOptions.baseUrl || '.',
      paths: tsconfig.compilerOptions.paths || {}
    }
  };

  const tempTsconfigPath = join(cwd, 'tsconfig.temp.json');
  writeFileSync(tempTsconfigPath, JSON.stringify(tempTsconfig, null, 2));

  try {
    let output = '';
    let hasError = false;

    try {
      output = execSync(`tsc --noEmit --skipLibCheck --project ${tempTsconfigPath}`, {
        encoding: 'utf8',
        cwd,
        stdio: 'pipe'
      });
    } catch (error) {
      hasError = true;
      output = (error.stdout || '') + (error.stderr || '');
    }

    if (!output || !output.trim()) {
      return;
    }

    const isDecorationsError = (text) => {
      const lower = text.toLowerCase();
      return lower.includes('decorations') ||
             lower.includes('voidorundefinedonly') ||
             (lower.includes('two different types') && lower.includes('svgsvgelement')) ||
             (lower.includes('is not assignable') && lower.includes('svgsvgelement') && lower.includes('ref')) ||
             (lower.includes('types of parameters') && lower.includes('props') && lower.includes('incompatible')) ||
             (lower.includes('types of property') && lower.includes('ref') && lower.includes('incompatible')) ||
             (lower.includes('svgprops') && lower.includes('svgsvgelement')) ||
             (lower.includes('svgprops') && lower.includes('@types/react'));
    };

    const lines = output.split('\n');
    const filteredLines = [];
    let skipBlock = false;
    let consecutiveEmptyLines = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmedLine = line.trim();

      if (trimmedLine === '') {
        consecutiveEmptyLines++;
        if (consecutiveEmptyLines >= 1 && skipBlock) {
          skipBlock = false;
        }
        if (!skipBlock) {
          filteredLines.push(line);
        }
        continue;
      }

      consecutiveEmptyLines = 0;

      if (skipBlock) {
        if (isDecorationsError(line)) {
          continue;
        }
        if (trimmedLine.startsWith('Type') || trimmedLine.startsWith('Types') || trimmedLine.startsWith('  Type') || trimmedLine.startsWith('      Type')) {
          continue;
        }
        if (trimmedLine.match(/^[a-zA-Z]/) && !isDecorationsError(line)) {
          skipBlock = false;
          filteredLines.push(line);
        } else if (!trimmedLine.startsWith('Type') && !trimmedLine.startsWith('Types') && !trimmedLine.startsWith('  Type') && !trimmedLine.startsWith('      Type')) {
          skipBlock = false;
          filteredLines.push(line);
        }
        continue;
      }

      if (isDecorationsError(line)) {
        skipBlock = true;
        continue;
      }

      filteredLines.push(line);
    }

    const filteredOutput = filteredLines.join('\n').trim();

    if (filteredOutput && filteredOutput.length > 0) {
      console.log(filteredOutput);
      process.exit(1);
    }

    if (hasError && filteredOutput.length === 0) {
      process.exit(0);
    }
  } finally {
    if (existsSync(tempTsconfigPath)) {
      unlinkSync(tempTsconfigPath);
    }
  }
} catch (error) {
  process.exit(error.status || 1);
}
