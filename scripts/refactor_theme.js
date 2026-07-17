const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');

const srcDir = path.join(__dirname, '../src');

/**
 * @param {string} dir
 * @returns {string[]}
 */
function findFiles(dir) {
  /** @type {string[]} */
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(findFiles(file));
    } else if (file.endsWith('.js') || file.endsWith('.tsx')) {
      results.push(file);
    }
  });
  return results;
}

const files = findFiles(srcDir);

files.forEach(file => {
  if (file.includes('ThemeContext.js') || file.includes('theme.js')) return;

  const code = fs.readFileSync(file, 'utf8');
  if (!code.includes('colors')) return;

  try {
    const ast = parser.parse(code, {
      sourceType: 'module',
      plugins: ['jsx', 'typescript']
    });

    let modified = false;
    let hasStyleSheet = false;
    let hasColorsImport = false;

    traverse(ast, {
      ImportDeclaration(path) {
        if (path.node.source.value.includes('theme/theme') || path.node.source.value.includes('theme')) {
          const specifiers = path.node.specifiers;
          const colorsIdx = specifiers.findIndex(s => t.isImportSpecifier(s) && t.isIdentifier(s.imported, { name: 'colors' }));
          if (colorsIdx > -1) {
            specifiers.splice(colorsIdx, 1);
            hasColorsImport = true;
            modified = true;
            if (specifiers.length === 0) {
              path.remove();
            }
          }
        }
      },
      CallExpression(path) {
        if (
          t.isMemberExpression(path.node.callee) &&
          t.isIdentifier(path.node.callee.object, { name: 'StyleSheet' }) &&
          t.isIdentifier(path.node.callee.property, { name: 'create' })
        ) {
          const parentDecl = path.findParent(p => p.isVariableDeclarator());
          if (parentDecl) {
            const declNode = /** @type {any} */ (parentDecl.node);
            if (t.isIdentifier(declNode.id, { name: 'styles' })) {
              hasStyleSheet = true;
              modified = true;
              declNode.id = t.identifier('useStyles');
              declNode.init = t.arrowFunctionExpression(
                [t.identifier('colors')],
                /** @type {any} */ (path.node)
              );
            }
          }
        }
      }
    });

    if (hasColorsImport) {
      const importAst = parser.parse('import { useAppTheme } from "@/context/ThemeContext";', { sourceType: 'module' });
      ast.program.body.unshift(importAst.program.body[0]);

      traverse(ast, {
        Function(path) {
          let returnsJSX = false;
          path.traverse({
            JSXElement() { returnsJSX = true; },
            JSXFragment() { returnsJSX = true; }
          });
          
          if (returnsJSX && t.isBlockStatement(path.node.body)) {
            let isComponent = false;
            const parentNode = path.parent;
            
            if (t.isFunctionDeclaration(path.node) && path.node.id && /^[A-Z]/.test(path.node.id.name)) {
              isComponent = true;
            } else if (t.isVariableDeclarator(parentNode) && t.isIdentifier(parentNode.id) && /^[A-Z]/.test(parentNode.id.name)) {
              isComponent = true;
            } else if (t.isExportDefaultDeclaration(parentNode)) {
              isComponent = true;
            }

            if (isComponent) {
              const alreadyInjected = path.node.body.body.some(stmt => 
                t.isVariableDeclaration(stmt) && 
                stmt.declarations.some(d => t.isObjectPattern(d.id) && d.id.properties.some(p => p.key.name === 'colors'))
              );
              
              if (!alreadyInjected) {
                const injectCode = hasStyleSheet 
                  ? 'const { colors } = useAppTheme();\nconst styles = useStyles(colors);'
                  : 'const { colors } = useAppTheme();';
                
                const injectAst = parser.parse(injectCode, { sourceType: 'module' });
                path.node.body.body.unshift(...injectAst.program.body);
                modified = true;
              }
            }
          }
        }
      });
    }

    if (modified) {
      const output = generate(ast, { retainLines: true }, code);
      fs.writeFileSync(file, output.code);
      console.log('Refactored:', file);
    }
  } catch (err) {
    console.error('Error parsing', file, err);
  }
});
