const path = require('path');

const ICON_BY_BASENAME = {
  'dockerfile':        'icon-package',
  'makefile':          'icon-tools',
  'gemfile':           'icon-ruby',
  'rakefile':          'icon-ruby',
  'package.json':      'icon-package',
  'package-lock.json': 'icon-lock',
  'yarn.lock':         'icon-lock',
  'cargo.toml':        'icon-package',
  'cargo.lock':        'icon-lock',
  '.gitignore':        'icon-git-branch',
  '.gitattributes':    'icon-git-branch',
  '.gitmodules':       'icon-git-branch',
  '.prettierrc':       'icon-settings',
  '.eslintrc':         'icon-settings',
  '.babelrc':          'icon-settings',
  '.editorconfig':     'icon-settings',
  '.nvmrc':            'icon-settings',
  '.npmrc':            'icon-settings',
  '.dockerignore':     'icon-settings',
  'license':           'icon-law',
  'licence':           'icon-law',
  'changelog':         'icon-book',
  'contributing':      'icon-book',
};

const ICON_BY_EXT = {
  // TypeScript
  '.ts':       'icon-file-code',
  '.tsx':      'icon-file-code',
  '.mts':      'icon-file-code',
  '.cts':      'icon-file-code',
  '.d.ts':     'icon-file-code',
  // JavaScript
  '.js':       'icon-file-code',
  '.jsx':      'icon-file-code',
  '.mjs':      'icon-file-code',
  '.cjs':      'icon-file-code',
  // Python
  '.py':       'icon-file-code',
  '.pyw':      'icon-file-code',
  '.ipynb':    'icon-file-code',
  // Ruby
  '.rb':       'icon-ruby',
  '.erb':      'icon-ruby',
  '.gemspec':  'icon-ruby',
  // Rust
  '.rs':       'icon-file-code',
  // Go
  '.go':       'icon-file-code',
  // Java / Kotlin
  '.java':     'icon-file-code',
  '.kt':       'icon-file-code',
  '.kts':      'icon-file-code',
  // C / C++
  '.c':        'icon-file-code',
  '.cpp':      'icon-file-code',
  '.cc':       'icon-file-code',
  '.h':        'icon-file-code',
  '.hpp':      'icon-file-code',
  // Shell
  '.sh':       'icon-terminal',
  '.bash':     'icon-terminal',
  '.zsh':      'icon-terminal',
  '.fish':     'icon-terminal',
  '.ps1':      'icon-terminal',
  // PHP
  '.php':      'icon-file-code',
  // Swift
  '.swift':    'icon-file-code',
  // Vue / Svelte / Astro
  '.vue':      'icon-file-code',
  '.svelte':   'icon-file-code',
  '.astro':    'icon-file-code',
  // Dart
  '.dart':     'icon-file-code',
  // Lua
  '.lua':      'icon-file-code',
  // R
  '.r':        'icon-file-code',
  // GraphQL
  '.graphql':  'icon-code',
  '.gql':      'icon-code',
  // Terraform
  '.tf':       'icon-settings',
  '.tfvars':   'icon-settings',
  // Protocol Buffers
  '.proto':    'icon-file-code',
  // Web
  '.html':     'icon-browser',
  '.htm':      'icon-browser',
  // CSS / Styles
  '.css':      'icon-paintcan',
  '.scss':     'icon-paintcan',
  '.less':     'icon-paintcan',
  '.sass':     'icon-paintcan',
  // Markdown / Docs
  '.md':       'icon-markdown',
  '.markdown': 'icon-markdown',
  '.txt':      'icon-file-text',
  '.rst':      'icon-book',
  '.adoc':     'icon-book',
  // Data / Config
  '.json':     'icon-code',
  '.jsonc':    'icon-code',
  '.json5':    'icon-code',
  '.yaml':     'icon-settings',
  '.yml':      'icon-settings',
  '.toml':     'icon-settings',
  '.ini':      'icon-settings',
  '.cfg':      'icon-settings',
  '.conf':     'icon-settings',
  '.xml':      'icon-database',
  '.csv':      'icon-database',
  '.tsv':      'icon-database',
  '.sql':      'icon-database',
  // Version control / diff
  '.patch':    'icon-diff',
  '.diff':     'icon-diff',
  // Lock / log
  '.lock':     'icon-lock',
  '.log':      'icon-file-text',
  // Web URLs
  '.url':      'icon-globe',
  // Env
  '.env':      'icon-key',
};

// A workbook (tranquil-automations opens any file with this ending as one) is Markdown by its
// extension, but not a document to read: it gets an icon of its own. The ending is written here
// too because the two packages share no code; tranquil-test-suite's workbook-tabs smoke suite
// holds this copy to tranquil-automations' rule.
const WORKBOOK_SUFFIX = '.workbook.md';

const TranquilThemeIcons = {
  activate() {},
  deactivate() {},
  provideFileIcons() {
    let defaultFileIcons = null;
    return {
      iconClassForPath(filePath) {
        const base = path.basename(filePath).toLowerCase();
        const ext  = path.extname(filePath).toLowerCase();

        if (ICON_BY_BASENAME[base]) return ICON_BY_BASENAME[base];
        if (base.startsWith('.env')) return 'icon-key';
        // The name as written, not `base`: the ending is matched by case, as the opener does.
        if (filePath.endsWith(WORKBOOK_SUFFIX)) return 'icon-workbook';
        if (ICON_BY_EXT[ext]) return ICON_BY_EXT[ext];

        if (!defaultFileIcons) {
          const pkg = atom.packages.getLoadedPackage('tree-view');
          if (pkg) defaultFileIcons = require(path.join(pkg.path, 'lib', 'default-file-icons'));
        }
        return defaultFileIcons ? defaultFileIcons.iconClassForPath(filePath) : 'icon-file-text';
      }
    };
  }
};

module.exports = TranquilThemeIcons;
