import { browser } from "wxt/browser";
import { defineContentScript } from "wxt/utils/define-content-script";

export default defineContentScript({
    matches: ['https://github.com/*'],
    main() {
        const file_icons: Record<string, string> = {
            'js': 'js.svg',
            'cjs': 'js.svg',
            'mjs': 'es.svg',
            'jsdoc': 'js.svg',
            'ts': 'ts.svg',
            'mts': 'ts.svg',
            'tsx': 'tsx.svg',
            'jsx': 'jsx.svg',
            'jsconfig*': 'js.svg',
            'tsconfig*': 'ts.svg',

            'py': 'py.svg',
            'pylintrc': 'py.svg',
            'pyproject.toml': 'pyproject.svg',
            'ipynb': 'py.svg',
            'python-version': 'py.svg',
            'vpython3': 'py.svg',

            'nim': 'nim.svg',
            'nimble': 'nim.svg',

            'java': 'java.svg',

            'json': 'json.svg',
            'json5': 'json.svg',
            'jsonc': 'json.svg',

            'css': 'css.svg',
            'scss': 'scss.svg',
            'less': 'less.svg',
            'sass': 'scss.svg',
            'styl': 'styl.svg',
            'html': 'html.svg',
            'xml': 'xml.svg',

            'next.config*': 'nextjs.svg',
            'vercel.json': 'vercel.svg',

            'vite*': 'vite.svg',
            'vitest*': 'vitest.svg',

            'fly.toml': 'fly.svg',
            'fly.private.toml': 'fly.svg',
            'fly.release.toml': 'fly.svg',

            'drizzle.config*': 'drizzle.svg',

            'wxt.config*': 'wxt.svg',
            'web-ext.config*': 'wxt.svg',

            'vue': 'vue.svg',

            'expo*': 'expo.svg',
            'altsource.json': 'altstore.svg',
            'altstore': 'altstore.svg',

            'luau': 'luau.svg',
            'luaurc': 'luau.svg',

            'wally.toml': 'wally.svg',
            'wally.lock': 'wally.svg',

            'aftman.toml': 'aftman.svg',

            'rokit.toml': 'rokit.svg',

            'darklua*': 'darklua.svg',

            'project.json': 'rojo-png.svg',
            'model.json': 'rojo-png.svg',

            'selene.toml': 'selene.svg',
            'stylua.toml': 'stylua.svg',
            'styluaignore': 'stylua.svg',

            'zap': 'zap.svg',

            'rbxm': 'rbxm.svg',
            'rbxl': 'rbxm.svg',
            'rbxmx': 'rbxmx.svg',
            'rbxlx': 'rbxmx.svg',

            'sublime-project': 'sublime.svg',
            'sublime-workspace': 'sublime.svg',

            'lua': 'lua.svg',
            'luarc': 'lua.svg',
            'luacheckrc': 'lua.svg',
            'luacov': 'luacov.svg',

            'php': 'php.svg',
            'phpcs': 'php.svg',
            'phpunit': 'php.svg',
            'php.ini': 'php.svg',

            'cpp': 'cpp.svg',
            'hpp': 'cpp.svg',
            'mm': 'ocpp.svg',
            'cmake': 'cmake.svg',
            'cmakelists.txt': 'cmake.svg',
            'cmakepresets.json': 'cmake.svg',
            'cmakecache.txt': 'cmake.svg',
            'c': 'c.svg',
            'h': 'c.svg',
            'cs': 'cs.svg',

            'vscode': 'vscode.svg',
            'vsconfig': 'vscode.svg',
            'vscodeignore': 'vscode.svg',
            'code-workspace': 'vscode.svg',

            'sln': 'vs.svg',
            'slnx': 'vs.svg',
            'suo': 'vs.svg',
            'props': 'msbuild.svg',
            'ruleset': 'msbuild.svg',
            'targets': 'msbuild.svg',
            'vbproj': 'msbuild.svg',
            'csproj': 'msbuild.svg',
            'vb': 'vs.svg',

            'config': 'config.svg',
            'cfg': 'config.svg',
            'cnfg': 'config.svg',
            'conf': 'config.svg',
            'ini': 'config.svg',
            'ignore': 'config.svg',
            'version*': 'config.svg',
            'revision*': 'config.svg',
            'yapf': 'config.svg',
            'flake8': 'config.svg',

            'nuget.config': 'nuget.svg',

            'vim': 'vim.svg',
            'vimrc': 'vim.svg',

            'sh': 'bash.svg',

            'sql': 'sql.svg',
            'sqlite': 'sqlite-lighter.svg',

            'lefthook*': 'lefthook.svg',

            'gn': 'ninja-by-alhadis.svg',
            'ninja': 'ninja-by-alhadis.svg',

            'go': 'go.svg',
            'golangci*': 'go.svg',
            'goreleaser*': 'go.svg',
            'go.mod': 'go.svg',
            'go.sum': 'go.svg',
            'textproto': 'go.svg',

            'rs': 'rust.svg',
            'cargo.toml': 'rust.svg',
            'cargo.lock': 'rust.svg',
            'rustfmt.toml': 'rust.svg',
            'rust-toolchain.toml': 'rust.svg',

            'blood': 'blood.svg',

            'zuri': 'zuri.svg',
            'blade': 'zuri.svg',

            'zig': 'zig.svg',
            'zig.toml': 'zig.svg',
            'zon': 'zig.svg',
            'ziggy': 'zig.svg',

            'rb': 'ruby.svg',
            'ruby': 'ruby.svg',
            'ru': 'ruby.svg',
            'ruby-version': 'ruby.svg',
            'gemfile': 'rubygems.svg',
            'gemfile.lock': 'rubygems.svg',
            'rakefile': 'ruby.svg',
            'rspec': 'ruby.svg',
            'yardopts': 'yardoc.svg',
            'yard.gemspec': 'yardoc.svg',
            'gemspec': 'rubygems.svg',
            'gem': 'rubygems.svg',

            'd': 'docker.svg',
            'docker-compose*': 'docker-pink.svg',
            'dockerignore': 'docker.svg',
            'dockerfile*': 'docker.svg',
            'doxyfile': 'doxygen',

            'nginx.conf': 'nginx.svg',

            'turbo.json': 'turborepo.svg',
            'turbo.jsonc': 'turborepo.svg',

            'bazelrc': 'bazel.svg',
            'bazelignore': 'bazel.svg',
            'bazelversion': 'bazel.svg',
            'bazel': 'bazel.svg',

            'tf': 'terraform.svg',
            'hcl': 'terraform.svg',

            'localsettings.php': 'mediawiki.svg',
            'wikitext': 'mediawiki.svg',
            'wiki': 'mediawiki.svg',
            'mediawiki': 'mediawiki.svg',
            'wikiwire.toml': 'wikiwire.svg',
            'wikiwireignore': 'wikiwire.svg',
            'wikilintrc.json': 'wikiparser.svg',

            'gitignore': 'git.svg',
            'gitallowed': 'git.svg',
            'gitreview': 'git.svg',
            'gitkeep': 'git.svg',
            'git': 'git.svg',
            'gitattributes': 'git.svg',
            'gitmodules': 'git.svg',
            'git-blame-ignore': 'git.svg',
            'git-blame-ignore-revs': 'git.svg',
            'worktreeinclude': 'git.svg',
            'pre-commit': 'git.svg',
            'mailmap': 'git.svg',

            'gitlab': 'gitlab.svg',
            'gitlab-ci.yml': 'gitlab.svg',
            'gitlab-ci.yaml': 'gitlab.svg',

            'cirrus.yml': 'cirrus.svg',
            'cirrus_dockerfile': 'cirrus.svg',
            'cirrus_requirements.txt': 'cirrus.svg',

            'env': 'env.svg',

            'prettier': 'prettier.svg',
            'prettierignore': 'prettier.svg',
            'prettierrc*': 'prettier.svg',
            'prettier*': 'prettier.svg',

            'stylelintrc*': 'stylelint.svg',
            'stylelintignore': 'stylelint.svg',

            'biome.json': 'biome.svg',
            'biome.jsonc': 'biome.svg',

            'oxfmtrc.json': 'oxc.svg',
            'oxfmtrc.jsonc': 'oxc.svg',
            'oxlintrc.json': 'oxc.svg',
            'oxlintrc.jsonc': 'oxc.svg',

            'webpack*': 'webpack.svg',

            'babelrc*': 'babel.svg',
            'babel.config*': 'babel.svg',

            'ttf': 'ttf.svg',
            'otf': 'ttf.svg',
            'woff': 'ttf.svg',
            'woff2': 'ttf.svg',
            'ttc': 'ttf.svg',

            'nojekyll': 'jekyll.svg',

            'zensical.toml': 'zensical.svg',

            'chromium_os': 'chromium.svg',
            'chromium-version': 'chromium.svg',
            'chromium_version': 'chromium.svg',
            'chromium_version.txt': 'chromium.svg',

            'ungoogled_chromium': 'ungoogled-chromium.svg',

            'nix': 'nix.svg',

            'md': 'md.svg',
            'markdown': 'md.svg',
            'mdx': 'mdx.svg',
            'csv': 'csv.svg',

            'yaml': 'yaml.svg',
            'yml': 'yaml.svg',
            'toml': 'toml.svg',

            'svelte': 'svelte.svg',
            'svelte.config*': 'svelte.svg',

            'astro': 'astro.svg',
            'astro.config*': 'astro.svg',

            'playwright*': 'playwright.svg',

            'knip.ts': 'knip.svg',
            'knip.js': 'knip.svg',
            'knip.mjs': 'knip.svg',
            'knip.cjs': 'knip.svg',
            'knip.json': 'knip.svg',

            'jest.config*': 'jest.svg',
            'nx.json': 'nx.svg',
            'nxignore': 'nx.svg',

            'package.json': 'npm.svg',
            'package-lock.json': 'npm.svg',
            'npmignore': 'npm.svg',
            'npmrc': 'npm.svg',
            'npmrc.yml': 'npm.svg',
            'nvmrc': 'npm.svg',
            'node-version': 'nodejs.svg',

            'pnpm-lock.yaml': 'pnpm.svg',
            'pnpm-workspace.yaml': 'pnpm.svg',
            'pnpm-workspace.yml': 'pnpm.svg',

            'yarn.lock': 'yarn.svg',
            'yarnrc': 'yarn.svg',
            'yarnrc.yml': 'yarn.svg',
            'yarnrc.yaml': 'yarn.svg',

            'bun.lock': 'bun.svg',
            'bun.lockb': 'bun.svg',
            'bunfig.toml': 'bun.svg',

            'deno.json': 'deno.svg',

            'markdownlint.json': 'nodejs.svg',
            'markdownlintignore': 'nodejs.svg',

            'renovate.json': 'renovate.svg',

            'tailwind.config*': 'tailwindcss.svg',

            'postcss.config*': 'postcss.svg',

            'railway.toml': 'railway.svg',
            'railway.json': 'railway.svg',
            'railwayignore': 'railway.svg',

            'eslintrc': 'eslint.svg',
            'eslintrc.js': 'eslint.svg',
            'eslintrc.cjs': 'eslint.svg',
            'eslintignore': 'eslint.svg',
            'eslint.config*': 'eslint.svg',
            'eslintrc.json': 'eslint.svg',
            'tsconfig.lint.json': 'eslint.svg',

            'codecov.yml': 'codecov.svg',
            'codecov.yaml': 'codecov.svg',

            'jsr*': 'jsr.svg',

            'djlintrc': 'djlint.svg',
            'djlintrc.json': 'djlint.svg',

            'browserslist': 'browserslist.svg',
            'browserslistrc': 'browserslist.svg',

            'crowdin.yml': 'crowdin.svg',
            'crowdin.yaml': 'crowdin.svg',

            'i18next.config.ts': 'i18next-64.svg',
            'i18next*': 'i18next-64.svg',

            'iml': 'intellij_idea.svg',

            'action.yml': 'actions.svg',
            'action.yaml': 'actions.svg',

            'dependabot.yml': 'dependabot.svg',
            'dependabot.yaml': 'dependabot.svg',

            'svg': 'svg.svg',
            'png': 'image.svg',
            'jpg': 'image.svg',
            'jpeg': 'image.svg',
            'gif': 'gif.svg',
            'webp': 'image.svg',
            'avif': 'image.svg',
            'apng': 'image.svg',
            'ico': 'ico.svg',

            'swift': 'swift.svg',
            'swift-format*': 'swift.svg',
            'swiftformat*': 'swift.svg',
            'swift-lint*': 'swift.svg',
            'swiftlint*': 'swift.svg',
            'swift-version*': 'swift.svg',
            'swiftversion*': 'swift.svg',

            'wrangler.toml': 'wrangler.svg',
            'wrangler.json': 'wrangler.svg',
            'wrangler.jsonc': 'wrangler.svg',
            'worker-configuration.d.ts': 'workers.svg',

            'streerc': 'discourse.svg',
            'discourse-compatibility': 'discourse.svg',

            'vcpkg.json': 'vcpkg.svg',
            'vcpkg-configuration.json': 'vcpkg.svg',

            'cname': 'cname.svg',

            'license*': 'license.svg',
            'copying': 'license.svg',
            'copyright': 'license.svg',
            'readme': 'readme.svg',
            'notice': 'readme.svg',
            'readme.md': 'readme.svg',
            'readme-*': 'readme.svg',
            'changelog': 'changelog.svg',
            'changelog.md': 'changelog.svg',
            'todo': 'todo.svg',
            'todo.md': 'todo.svg',
            'security': 'security.svg',
            'security.md': 'security.svg',
            'contributing': 'contributing.svg',
            'contributing.md': 'contributing.svg',
            'authors': 'authors.svg',
            'authors.md': 'authors.svg',

            'cspell.json': 'cspell.svg',
            'cspell.yaml': 'cspell.svg',
            'cspell.yml': 'cspell.svg',
            'cspell.config*': 'cspell.svg',

            'hbs': 'handlebars.svg',
            'mustache': 'mustache.svg',
            'twig': 'twig.svg',

            'svgo.config.mjs': 'svgo.svg',
            'svgo.config.js': 'svgo.svg',

            'localazy.json': 'localazy.svg',

            'netlify*': 'netlify.svg',

            'sonar': 'sonar.svg',
            'sonar-project.properties': 'sonar.svg',

            'cliff.toml': 'gitcliff-png.svg',

            'zizmor.yml': 'zizmor.svg',
            'zizmor.yaml': 'zizmor.svg',

            'release-please-manifest.json': 'googlecloud.svg',
            'release-please-config.json': 'googlecloud.svg',

            'cursorrules': 'cursor.svg',
            'cursorignore': 'cursor.svg',
            'mdc': 'cursor.svg',
            'claude.md': 'claude.svg',
            'gemini.md': 'gemini-65.svg',
            'geminiignore': 'gemini-65.svg',
            'acp': 'acp.svg',
            'acp.md': 'acp.svg',
        };

        const folder_icons: Record<string, string> = {
            // unlike file_icons, folder_icons entries should begin with a `.` if necessary
            'src': 'src',
            'source': 'src',
            'dist': 'dist',
            'docs': 'docs',

            'public': 'public',
            'images': 'public',
            'assets': 'assets',

            'i18n': 'i18n',
            '.i18n': 'i18n',

            'lib': 'lib',
            '.lib': 'lib',
            'libs': 'lib',
            '.libs': 'lib',
            'library': 'lib',
            '.library': 'lib',
            
            'app': 'app',
            'apps': 'app',

            'packages': 'packages',

            'convex': 'convex',

            'include': 'include',
            'scripts': 'scripts',
            'script': 'scripts',
            'test': 'test',
            'tests': 'test',

            'mediawiki': 'mediawiki',

            '.vscode': 'vscode',
            '.github': 'github',
            '.husky': 'husky',
            '.moonwave': 'moonwave',
        };

        const wildcard_suffix_file_icons: { prefix: string; icon: string }[] = [];
        for (const key of Object.keys(file_icons)) {
            if (key.endsWith('*')) {
                wildcard_suffix_file_icons.push({
                    prefix: key.slice(0, -1),
                    icon: file_icons[key],
                });

                wildcard_suffix_file_icons.push({
                    prefix: '.' + key.slice(0, -1),
                    icon: file_icons[key],
                });

                delete file_icons[key];
            }
        }

        function get_icon_url(file_name: string) {
            const name_lower = file_name.toLowerCase();

            // 1
            if (file_icons[name_lower]) {
                return browser.runtime.getURL(`icons/files/${file_icons[name_lower]}`);
            };

            // 2
            for (const { prefix, icon } of wildcard_suffix_file_icons) {
                if (name_lower.startsWith(prefix)) {
                    return browser.runtime.getURL(`icons/files/${icon}`);
                };
            };

            // 3
            const parts = name_lower.split('.');
            for (let i = 0; i < parts.length; i++) {
                const suffix = parts.slice(i).join('.');
                if (!suffix) continue;
                if (file_icons[suffix]) {
                    return browser.runtime.getURL(`icons/files/${file_icons[suffix]}`);
                };
            };

            // 4
            if (name_lower.startsWith('.')) {
                const after_dot = name_lower.slice(1);
                const segments = after_dot.split(/[\._-]/);

                if (segments.length > 0 && segments[0]) {
                    const stem = segments[0];
                    if (file_icons[stem]) {
                        return browser.runtime.getURL(`icons/files/${file_icons[stem]}`);
                    };
                };
            };

            return null;
        };

        function get_folder_icon_url(folder_name: string) {
            const name_lower = folder_name.toLowerCase();

            // 1
            const parts = name_lower.split('.');
            for (let i = 0; i < parts.length; i++) {
                const suffix = parts.slice(i).join('.');
                if (!suffix) continue;
                if (folder_icons[suffix]) {
                    return browser.runtime.getURL(`icons/folders/${folder_icons[suffix]}.svg`);
                };
            };

            // 2
            if (name_lower.startsWith('.')) {
                const after_dot = name_lower.slice(1);
                const segments = after_dot.split(/[\._-]/);

                if (segments.length > 0 && segments[0]) {
                    const stem = segments[0];
                    if (folder_icons[stem]) {
                        return browser.runtime.getURL(`icons/folders/${folder_icons[stem]}.svg`);
                    };
                };
            };

            // 3
            const s_parts = name_lower.split('/');
            for (let i = 0; i < s_parts.length; i++) {
                if (folder_icons[s_parts[i]]) {
                    return browser.runtime.getURL(`icons/folders/${folder_icons[s_parts[i]]}.svg`);
                };
            };

            return null;
        };

        function replace_file_icon(row: Element, icon_element: Element, file_name: string) {
            if (!icon_element) return;

            const url = get_icon_url(file_name);
            if (!url) return;

            if (icon_element.getAttribute('data-replaced')) return;

            const img = document.createElement('img');
            img.src = url;

            img.className = icon_element.getAttribute('class') || '';
            img.setAttribute('data-replaced', 'true');

            img.style.width = '16px';
            img.style.height = '16px';
            img.style.verticalAlign = 'text-bottom';
            icon_element.replaceWith(img);
        };

        function replace_folder_icon(row: Element, icon_element: Element, folder_name: string) {
            if (!icon_element) return;

            const url = get_folder_icon_url(folder_name);
            if (!url) return;

            if (icon_element.getAttribute('data-replaced')) return;

            const img = document.createElement('img');
            img.src = url;

            img.className = icon_element.getAttribute('class') || '';
            img.setAttribute('data-replaced', 'true');

            img.style.width = '16px';
            img.style.height = '16px';
            img.style.verticalAlign = 'text-bottom';
            icon_element.replaceWith(img);
        };

        function process_main_table(root: Document | Element = document) {
            const rows = root.querySelectorAll('tr.react-directory-row');

            rows.forEach(row => {
                const link = row.querySelector('a.Link--primary');
                if (!link) return;

                const file_name = link.textContent?.trim() || '';
                const svg = row.querySelector('svg.octicon');

                if (svg && (svg.classList.contains('octicon-file') || svg.classList.contains('octicon-file-text') || svg.classList.contains('color-fg-muted'))) {
                    replace_file_icon(row, svg, file_name);
                } else if (svg && (svg.classList.contains('octicon-file-directory') || svg.classList.contains('octicon-file-directory-fill') || svg.classList.contains('icon-directory'))) {
                    replace_folder_icon(row, svg, file_name);
                };
            });
        }

        function process_sidebar_tree(root: Document | Element = document) {
            const items = root.querySelectorAll('li.PRIVATE_TreeView-item');

            items.forEach(item => {
                if (item.hasAttribute('aria-expanded')) return;

                const name_span_container = item.querySelector('.PRIVATE_TreeView-item-content-text');
                if (!name_span_container) return;

                const file_name = name_span_container.textContent?.trim() || '';

                const visual_container = item.querySelector('.PRIVATE_TreeView-item-visual');
                if (!visual_container) return;

                const svg = visual_container.querySelector('svg');
                if (!svg) return;

                if (svg.classList.contains('octicon-file')) {
                    replace_file_icon(item, svg, file_name);
                };
            });
        }

        function apply_extension_icons(root: Document | Element = document) {
            process_main_table(root);
            process_sidebar_tree(root);
        };

        // init
        apply_extension_icons();

        // observer for navigation/lazy loading
        const observer = new MutationObserver(mutations => {
            let should_update = false;
            for (const m of mutations) {
                if (m.addedNodes.length > 0) {
                    should_update = true;
                    break;
                };
            };

            if (should_update) {
                apply_extension_icons();
            };
        });

        observer.observe(document.body, { childList: true, subtree: true });
    }
});
