const path = require('path');

const TranquilThemeIcons = {
  activate() {},
  deactivate() {},
  provideFileIcons() {
    let defaultFileIcons = null;
    return {
      iconClassForPath(filePath) {
        if (typeof filePath === 'string' && filePath.endsWith('.url')) {
          return 'icon-browser';
        }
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
