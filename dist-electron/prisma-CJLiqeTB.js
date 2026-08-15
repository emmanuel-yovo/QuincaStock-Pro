import { createRequire } from 'node:module';
import { app } from 'electron';
import path from 'node:path';
//#region \0rolldown/runtime.js
var __create = Object.create,
  __defProp = Object.defineProperty,
  __getOwnPropDesc = Object.getOwnPropertyDescriptor,
  __getOwnPropNames = Object.getOwnPropertyNames,
  __getProtoOf = Object.getPrototypeOf,
  __hasOwnProp = Object.prototype.hasOwnProperty,
  __commonJSMin = (e, t) => () => (
    t || (e((t = { exports: {} }).exports, t), (e = null)),
    t.exports
  ),
  __exportAll = (e, t) => {
    let n = {};
    for (var r in e)
      __defProp(n, r, {
        get: e[r],
        enumerable: !0,
      });
    return (t || __defProp(n, Symbol.toStringTag, { value: 'Module' }), n);
  },
  __copyProps = (e, t, n, r) => {
    if ((t && typeof t == 'object') || typeof t == 'function')
      for (var i = __getOwnPropNames(t), a = 0, o = i.length, s; a < o; a++)
        ((s = i[a]),
          !__hasOwnProp.call(e, s) &&
            s !== n &&
            __defProp(e, s, {
              get: ((e) => t[e]).bind(null, s),
              enumerable: !(r = __getOwnPropDesc(t, s)) || r.enumerable,
            }));
    return e;
  },
  __toESM = (e, t, n) => (
    (n = e == null ? {} : __create(__getProtoOf(e))),
    __copyProps(
      t || !e || !e.__esModule || !__hasOwnProp.call(e, 'default')
        ? __defProp(n, 'default', {
            value: e,
            enumerable: !0,
          })
        : n,
      e,
    )
  ),
  __require = /* @__PURE__ */ createRequire(import.meta.url),
  require_library = /* @__PURE__ */ __commonJSMin((exports, module) => {
    var pu = Object.create,
      Fr = Object.defineProperty,
      du = Object.getOwnPropertyDescriptor,
      mu = Object.getOwnPropertyNames,
      fu = Object.getPrototypeOf,
      gu = Object.prototype.hasOwnProperty,
      H = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports),
      Gt = (e, t) => {
        for (var n in t)
          Fr(e, n, {
            get: t[n],
            enumerable: !0,
          });
      },
      To = (e, t, n, r) => {
        if ((t && typeof t == 'object') || typeof t == 'function')
          for (let i of mu(t))
            !gu.call(e, i) &&
              i !== n &&
              Fr(e, i, {
                get: () => t[i],
                enumerable: !(r = du(t, i)) || r.enumerable,
              });
        return e;
      },
      _ = (e, t, n) => (
        (n = e == null ? {} : pu(fu(e))),
        To(
          t || !e || !e.__esModule
            ? Fr(n, 'default', {
                value: e,
                enumerable: !0,
              })
            : n,
          e,
        )
      ),
      hu = (e) => To(Fr({}, '__esModule', { value: !0 }), e),
      Ho = H((e, t) => {
        var n = t.exports;
        t.exports.default = n;
        var r = '\x1B[',
          i = '\x1B]',
          a = '\x07',
          o = ';',
          s = process.env.TERM_PROGRAM === 'Apple_Terminal';
        ((n.cursorTo = (e, t) => {
          if (typeof e != 'number') throw TypeError('The `x` argument is required');
          return typeof t == 'number' ? r + (t + 1) + ';' + (e + 1) + 'H' : r + (e + 1) + 'G';
        }),
          (n.cursorMove = (e, t) => {
            if (typeof e != 'number') throw TypeError('The `x` argument is required');
            let n = '';
            return (
              e < 0 ? (n += r + -e + 'D') : e > 0 && (n += r + e + 'C'),
              t < 0 ? (n += r + -t + 'A') : t > 0 && (n += r + t + 'B'),
              n
            );
          }),
          (n.cursorUp = (e = 1) => r + e + 'A'),
          (n.cursorDown = (e = 1) => r + e + 'B'),
          (n.cursorForward = (e = 1) => r + e + 'C'),
          (n.cursorBackward = (e = 1) => r + e + 'D'),
          (n.cursorLeft = r + 'G'),
          (n.cursorSavePosition = s ? '\x1B7' : r + 's'),
          (n.cursorRestorePosition = s ? '\x1B8' : r + 'u'),
          (n.cursorGetPosition = r + '6n'),
          (n.cursorNextLine = r + 'E'),
          (n.cursorPrevLine = r + 'F'),
          (n.cursorHide = r + '?25l'),
          (n.cursorShow = r + '?25h'),
          (n.eraseLines = (e) => {
            let t = '';
            for (let r = 0; r < e; r++) t += n.eraseLine + (r < e - 1 ? n.cursorUp() : '');
            return (e && (t += n.cursorLeft), t);
          }),
          (n.eraseEndLine = r + 'K'),
          (n.eraseStartLine = r + '1K'),
          (n.eraseLine = r + '2K'),
          (n.eraseDown = r + 'J'),
          (n.eraseUp = r + '1J'),
          (n.eraseScreen = r + '2J'),
          (n.scrollUp = r + 'S'),
          (n.scrollDown = r + 'T'),
          (n.clearScreen = '\x1Bc'),
          (n.clearTerminal =
            process.platform === 'win32'
              ? `${n.eraseScreen}${r}0f`
              : `${n.eraseScreen}${r}3J${r}H`),
          (n.beep = a),
          (n.link = (e, t) => [i, '8', o, o, t, a, e, i, '8', o, o, a].join('')),
          (n.image = (e, t = {}) => {
            let n = `${i}1337;File=inline=1`;
            return (
              t.width && (n += `;width=${t.width}`),
              t.height && (n += `;height=${t.height}`),
              t.preserveAspectRatio === !1 && (n += ';preserveAspectRatio=0'),
              n + ':' + e.toString('base64') + a
            );
          }),
          (n.iTerm = {
            setCwd: (e = process.cwd()) => `${i}50;CurrentDir=${e}${a}`,
            annotation: (e, t = {}) => {
              let n = `${i}1337;`,
                r = typeof t.x < 'u',
                o = typeof t.y < 'u';
              if ((r || o) && !(r && o && typeof t.length < 'u'))
                throw Error('`x`, `y` and `length` must be defined when `x` or `y` is defined');
              return (
                (e = e.replace(/\|/g, '')),
                (n += t.isHidden ? 'AddHiddenAnnotation=' : 'AddAnnotation='),
                t.length > 0
                  ? (n += (r ? [e, t.length, t.x, t.y] : [t.length, e]).join('|'))
                  : (n += e),
                n + a
              );
            },
          }));
      }),
      ai = H((e, t) => {
        t.exports = (e, t = process.argv) => {
          let n = e.startsWith('-') ? '' : e.length === 1 ? '-' : '--',
            r = t.indexOf(n + e),
            i = t.indexOf('--');
          return r !== -1 && (i === -1 || r < i);
        };
      }),
      Zo = H((e, t) => {
        var n = __require('os'),
          r = __require('tty'),
          i = ai(),
          { env: a } = process,
          o;
        (i('no-color') || i('no-colors') || i('color=false') || i('color=never')
          ? (o = 0)
          : (i('color') || i('colors') || i('color=true') || i('color=always')) && (o = 1),
          'FORCE_COLOR' in a &&
            (o =
              a.FORCE_COLOR === 'true'
                ? 1
                : a.FORCE_COLOR === 'false'
                  ? 0
                  : a.FORCE_COLOR.length === 0
                    ? 1
                    : Math.min(parseInt(a.FORCE_COLOR, 10), 3)));
        function s(e) {
          return (
            e !== 0 && {
              level: e,
              hasBasic: !0,
              has256: e >= 2,
              has16m: e >= 3,
            }
          );
        }
        function c(e, t) {
          if (o === 0) return 0;
          if (i('color=16m') || i('color=full') || i('color=truecolor')) return 3;
          if (i('color=256')) return 2;
          if (e && !t && o === void 0) return 0;
          let r = o || 0;
          if (a.TERM === 'dumb') return r;
          if (process.platform === 'win32') {
            let e = n.release().split('.');
            return Number(e[0]) >= 10 && Number(e[2]) >= 10586
              ? Number(e[2]) >= 14931
                ? 3
                : 2
              : 1;
          }
          if ('CI' in a)
            return [
              'TRAVIS',
              'CIRCLECI',
              'APPVEYOR',
              'GITLAB_CI',
              'GITHUB_ACTIONS',
              'BUILDKITE',
            ].some((e) => e in a) || a.CI_NAME === 'codeship'
              ? 1
              : r;
          if ('TEAMCITY_VERSION' in a)
            return +!!/^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(a.TEAMCITY_VERSION);
          if (a.COLORTERM === 'truecolor') return 3;
          if ('TERM_PROGRAM' in a) {
            let e = parseInt((a.TERM_PROGRAM_VERSION || '').split('.')[0], 10);
            switch (a.TERM_PROGRAM) {
              case 'iTerm.app':
                return e >= 3 ? 3 : 2;
              case 'Apple_Terminal':
                return 2;
            }
          }
          return /-256(color)?$/i.test(a.TERM)
            ? 2
            : /^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(a.TERM) ||
                'COLORTERM' in a
              ? 1
              : r;
        }
        function l(e) {
          return s(c(e, e && e.isTTY));
        }
        t.exports = {
          supportsColor: l,
          stdout: s(c(!0, r.isatty(1))),
          stderr: s(c(!0, r.isatty(2))),
        };
      }),
      ts = H((e, t) => {
        var n = Zo(),
          r = ai();
        function i(e) {
          if (/^\d{3,4}$/.test(e)) {
            let t = /(\d{1,2})(\d{2})/.exec(e);
            return {
              major: 0,
              minor: parseInt(t[1], 10),
              patch: parseInt(t[2], 10),
            };
          }
          let t = (e || '').split('.').map((e) => parseInt(e, 10));
          return {
            major: t[0],
            minor: t[1],
            patch: t[2],
          };
        }
        function a(e) {
          let { env: t } = process;
          if ('FORCE_HYPERLINK' in t)
            return !(t.FORCE_HYPERLINK.length > 0 && parseInt(t.FORCE_HYPERLINK, 10) === 0);
          if (
            r('no-hyperlink') ||
            r('no-hyperlinks') ||
            r('hyperlink=false') ||
            r('hyperlink=never')
          )
            return !1;
          if (r('hyperlink=true') || r('hyperlink=always') || 'NETLIFY' in t) return !0;
          if (
            !n.supportsColor(e) ||
            (e && !e.isTTY) ||
            process.platform === 'win32' ||
            'CI' in t ||
            'TEAMCITY_VERSION' in t
          )
            return !1;
          if ('TERM_PROGRAM' in t) {
            let e = i(t.TERM_PROGRAM_VERSION);
            switch (t.TERM_PROGRAM) {
              case 'iTerm.app':
                return e.major === 3 ? e.minor >= 1 : e.major > 3;
              case 'WezTerm':
                return e.major >= 20200620;
              case 'vscode':
                return e.major > 1 || (e.major === 1 && e.minor >= 72);
            }
          }
          if ('VTE_VERSION' in t) {
            if (t.VTE_VERSION === '0.50.0') return !1;
            let e = i(t.VTE_VERSION);
            return e.major > 0 || e.minor >= 50;
          }
          return !1;
        }
        t.exports = {
          supportsHyperlink: a,
          stdout: a(process.stdout),
          stderr: a(process.stderr),
        };
      }),
      ns = H((e, t) => {
        var n = Ho(),
          r = ts(),
          i = (e, t, { target: i = 'stdout', ...a } = {}) =>
            r[i]
              ? n.link(e, t)
              : a.fallback === !1
                ? e
                : typeof a.fallback == 'function'
                  ? a.fallback(e, t)
                  : `${e} (\u200B${t}\u200B)`;
        ((t.exports = (e, t, n = {}) => i(e, t, n)),
          (t.exports.stderr = (e, t, n = {}) =>
            i(e, t, {
              target: 'stderr',
              ...n,
            })),
          (t.exports.isSupported = r.stdout),
          (t.exports.stderr.isSupported = r.stderr));
      }),
      os = H((e, t) => {
        t.exports = {
          name: '@prisma/internals',
          version: '6.4.1',
          description: "This package is intended for Prisma's internal use",
          main: 'dist/index.js',
          types: 'dist/index.d.ts',
          repository: {
            type: 'git',
            url: 'https://github.com/prisma/prisma.git',
            directory: 'packages/internals',
          },
          homepage: 'https://www.prisma.io',
          author: 'Tim Suchanek <suchanek@prisma.io>',
          bugs: 'https://github.com/prisma/prisma/issues',
          license: 'Apache-2.0',
          scripts: {
            dev: 'DEV=true tsx helpers/build.ts',
            build: 'tsx helpers/build.ts',
            test: 'dotenv -e ../../.db.env -- jest --silent',
            prepublishOnly: 'pnpm run build',
          },
          files: [
            'README.md',
            'dist',
            '!**/libquery_engine*',
            '!dist/get-generators/engines/*',
            'scripts',
          ],
          devDependencies: {
            '@antfu/ni': '0.21.12',
            '@babel/helper-validator-identifier': '7.24.7',
            '@opentelemetry/api': '1.9.0',
            '@swc/core': '1.2.204',
            '@swc/jest': '0.2.37',
            '@types/babel__helper-validator-identifier': '7.15.2',
            '@types/jest': '29.5.14',
            '@types/node': '18.19.31',
            '@types/resolve': '1.20.6',
            archiver: '6.0.2',
            'checkpoint-client': '1.1.33',
            'cli-truncate': '2.1.0',
            dotenv: '16.4.7',
            esbuild: '0.24.2',
            'escape-string-regexp': '4.0.0',
            execa: '5.1.1',
            'fast-glob': '3.3.3',
            'find-up': '5.0.0',
            'fp-ts': '2.16.9',
            'fs-extra': '11.1.1',
            'fs-jetpack': '5.1.0',
            'global-dirs': '4.0.0',
            globby: '11.1.0',
            'identifier-regex': '1.0.0',
            'indent-string': '4.0.0',
            'is-windows': '1.0.2',
            'is-wsl': '3.1.0',
            jest: '29.7.0',
            'jest-junit': '16.0.0',
            kleur: '4.1.5',
            'mock-stdin': '1.0.0',
            'new-github-issue-url': '0.2.1',
            'node-fetch': '3.3.2',
            'npm-packlist': '5.1.3',
            open: '7.4.2',
            'p-map': '4.0.0',
            'read-package-up': '11.0.0',
            'replace-string': '3.1.0',
            resolve: '1.22.10',
            'string-width': '4.2.3',
            'strip-ansi': '6.0.1',
            'strip-indent': '3.0.0',
            'temp-dir': '2.0.0',
            tempy: '1.0.1',
            'terminal-link': '2.1.1',
            tmp: '0.2.3',
            'ts-node': '10.9.2',
            'ts-pattern': '5.6.2',
            'ts-toolbelt': '9.6.0',
            typescript: '5.4.5',
            yarn: '1.22.22',
          },
          dependencies: {
            '@prisma/config': 'workspace:*',
            '@prisma/debug': 'workspace:*',
            '@prisma/engines': 'workspace:*',
            '@prisma/fetch-engine': 'workspace:*',
            '@prisma/generator-helper': 'workspace:*',
            '@prisma/get-platform': 'workspace:*',
            '@prisma/prisma-schema-wasm': '6.4.0-29.a9055b89e58b4b5bfb59600785423b1db3d0e75d',
            '@prisma/schema-files-loader': 'workspace:*',
            arg: '5.0.2',
            prompts: '2.4.2',
          },
          peerDependencies: { typescript: '>=5.1.0' },
          peerDependenciesMeta: { typescript: { optional: !0 } },
          sideEffects: !1,
        };
      }),
      fi = H((e, t) => {
        t.exports = {
          name: '@prisma/engines-version',
          version: '6.4.0-29.a9055b89e58b4b5bfb59600785423b1db3d0e75d',
          main: 'index.js',
          types: 'index.d.ts',
          license: 'Apache-2.0',
          author: 'Tim Suchanek <suchanek@prisma.io>',
          prisma: { enginesVersion: 'a9055b89e58b4b5bfb59600785423b1db3d0e75d' },
          repository: {
            type: 'git',
            url: 'https://github.com/prisma/engines-wrapper.git',
            directory: 'packages/engines-version',
          },
          devDependencies: {
            '@types/node': '18.19.76',
            typescript: '4.9.5',
          },
          files: ['index.js', 'index.d.ts'],
          scripts: { build: 'tsc -d' },
        };
      }),
      gi = H((e) => {
        (Object.defineProperty(e, '__esModule', { value: !0 }),
          (e.enginesVersion = void 0),
          (e.enginesVersion = fi().prisma.enginesVersion));
      }),
      ls = H((e, t) => {
        t.exports = {
          name: 'dotenv',
          version: '16.4.7',
          description: 'Loads environment variables from .env file',
          main: 'lib/main.js',
          types: 'lib/main.d.ts',
          exports: {
            '.': {
              types: './lib/main.d.ts',
              require: './lib/main.js',
              default: './lib/main.js',
            },
            './config': './config.js',
            './config.js': './config.js',
            './lib/env-options': './lib/env-options.js',
            './lib/env-options.js': './lib/env-options.js',
            './lib/cli-options': './lib/cli-options.js',
            './lib/cli-options.js': './lib/cli-options.js',
            './package.json': './package.json',
          },
          scripts: {
            'dts-check': 'tsc --project tests/types/tsconfig.json',
            lint: 'standard',
            pretest: 'npm run lint && npm run dts-check',
            test: 'tap run --allow-empty-coverage --disable-coverage --timeout=60000',
            'test:coverage': 'tap run --show-full-coverage --timeout=60000 --coverage-report=lcov',
            prerelease: 'npm test',
            release: 'standard-version',
          },
          repository: {
            type: 'git',
            url: 'git://github.com/motdotla/dotenv.git',
          },
          funding: 'https://dotenvx.com',
          keywords: ['dotenv', 'env', '.env', 'environment', 'variables', 'config', 'settings'],
          readmeFilename: 'README.md',
          license: 'BSD-2-Clause',
          devDependencies: {
            '@types/node': '^18.11.3',
            decache: '^4.6.2',
            sinon: '^14.0.1',
            standard: '^17.0.0',
            'standard-version': '^9.5.0',
            tap: '^19.2.0',
            typescript: '^4.8.4',
          },
          engines: { node: '>=12' },
          browser: { fs: !1 },
        };
      }),
      ds = H((e, t) => {
        var n = __require('fs'),
          r = __require('path'),
          i = __require('os'),
          a = __require('crypto'),
          o = ls().version,
          s =
            /(?:^|^)\s*(?:export\s+)?([\w.-]+)(?:\s*=\s*?|:\s+?)(\s*'(?:\\'|[^'])*'|\s*"(?:\\"|[^"])*"|\s*`(?:\\`|[^`])*`|[^#\r\n]+)?\s*(?:#.*)?(?:$|$)/gm;
        function c(e) {
          let t = {},
            n = e.toString();
          n = n.replace(/\r\n?/gm, '\n');
          let r;
          for (; (r = s.exec(n)) != null;) {
            let e = r[1],
              n = r[2] || '';
            n = n.trim();
            let i = n[0];
            ((n = n.replace(/^(['"`])([\s\S]*)\1$/gm, '$2')),
              i === '"' && ((n = n.replace(/\\n/g, '\n')), (n = n.replace(/\\r/g, '\r'))),
              (t[e] = n));
          }
          return t;
        }
        function l(e) {
          let t = g(e),
            n = P.configDotenv({ path: t });
          if (!n.parsed) {
            let e = /* @__PURE__ */ Error(`MISSING_DATA: Cannot parse ${t} for an unknown reason`);
            throw ((e.code = 'MISSING_DATA'), e);
          }
          let r = p(e).split(','),
            i = r.length,
            a;
          for (let e = 0; e < i; e++)
            try {
              let t = h(n, r[e].trim());
              a = P.decrypt(t.ciphertext, t.key);
              break;
            } catch (t) {
              if (e + 1 >= i) throw t;
            }
          return P.parse(a);
        }
        function u(e) {
          console.log(`[dotenv@${o}][INFO] ${e}`);
        }
        function d(e) {
          console.log(`[dotenv@${o}][WARN] ${e}`);
        }
        function f(e) {
          console.log(`[dotenv@${o}][DEBUG] ${e}`);
        }
        function p(e) {
          return e && e.DOTENV_KEY && e.DOTENV_KEY.length > 0
            ? e.DOTENV_KEY
            : process.env.DOTENV_KEY && process.env.DOTENV_KEY.length > 0
              ? process.env.DOTENV_KEY
              : '';
        }
        function h(e, t) {
          let n;
          try {
            n = new URL(t);
          } catch (e) {
            if (e.code === 'ERR_INVALID_URL') {
              let e = /* @__PURE__ */ Error(
                'INVALID_DOTENV_KEY: Wrong format. Must be in valid uri format like dotenv://:key_1234@dotenvx.com/vault/.env.vault?environment=development',
              );
              throw ((e.code = 'INVALID_DOTENV_KEY'), e);
            }
            throw e;
          }
          let r = n.password;
          if (!r) {
            let e = /* @__PURE__ */ Error('INVALID_DOTENV_KEY: Missing key part');
            throw ((e.code = 'INVALID_DOTENV_KEY'), e);
          }
          let i = n.searchParams.get('environment');
          if (!i) {
            let e = /* @__PURE__ */ Error('INVALID_DOTENV_KEY: Missing environment part');
            throw ((e.code = 'INVALID_DOTENV_KEY'), e);
          }
          let a = `DOTENV_VAULT_${i.toUpperCase()}`,
            o = e.parsed[a];
          if (!o) {
            let e = /* @__PURE__ */ Error(
              `NOT_FOUND_DOTENV_ENVIRONMENT: Cannot locate environment ${a} in your .env.vault file.`,
            );
            throw ((e.code = 'NOT_FOUND_DOTENV_ENVIRONMENT'), e);
          }
          return {
            ciphertext: o,
            key: r,
          };
        }
        function g(e) {
          let t = null;
          if (e && e.path && e.path.length > 0) {
            if (Array.isArray(e.path))
              for (let r of e.path)
                n.existsSync(r) && (t = r.endsWith('.vault') ? r : `${r}.vault`);
            else t = e.path.endsWith('.vault') ? e.path : `${e.path}.vault`;
          } else t = r.resolve(process.cwd(), '.env.vault');
          return n.existsSync(t) ? t : null;
        }
        function v(e) {
          return e[0] === '~' ? r.join(i.homedir(), e.slice(1)) : e;
        }
        function C(e) {
          u('Loading env from encrypted .env.vault');
          let t = P._parseVault(e),
            n = process.env;
          return (
            e && e.processEnv != null && (n = e.processEnv),
            P.populate(n, t, e),
            { parsed: t }
          );
        }
        function D(e) {
          let t = r.resolve(process.cwd(), '.env'),
            i = 'utf8',
            a = !!(e && e.debug);
          e && e.encoding
            ? (i = e.encoding)
            : a && f('No encoding is specified. UTF-8 is used by default');
          let o = [t];
          if (e && e.path) {
            if (!Array.isArray(e.path)) o = [v(e.path)];
            else {
              o = [];
              for (let t of e.path) o.push(v(t));
            }
          }
          let s,
            c = {};
          for (let t of o)
            try {
              let r = P.parse(n.readFileSync(t, { encoding: i }));
              P.populate(c, r, e);
            } catch (e) {
              (a && f(`Failed to load ${t} ${e.message}`), (s = e));
            }
          let l = process.env;
          return (
            e && e.processEnv != null && (l = e.processEnv),
            P.populate(l, c, e),
            s
              ? {
                  parsed: c,
                  error: s,
                }
              : { parsed: c }
          );
        }
        function O(e) {
          if (p(e).length === 0) return P.configDotenv(e);
          let t = g(e);
          return t
            ? P._configVault(e)
            : (d(
                `You set DOTENV_KEY but you are missing a .env.vault file at ${t}. Did you forget to build it?`,
              ),
              P.configDotenv(e));
        }
        function k(e, t) {
          let n = Buffer.from(t.slice(-64), 'hex'),
            r = Buffer.from(e, 'base64'),
            i = r.subarray(0, 12),
            o = r.subarray(-16);
          r = r.subarray(12, -16);
          try {
            let e = a.createDecipheriv('aes-256-gcm', n, i);
            return (e.setAuthTag(o), `${e.update(r)}${e.final()}`);
          } catch (e) {
            let t = e instanceof RangeError,
              n = e.message === 'Invalid key length',
              r = e.message === 'Unsupported state or unable to authenticate data';
            if (t || n) {
              let e = /* @__PURE__ */ Error(
                'INVALID_DOTENV_KEY: It must be 64 characters long (or more)',
              );
              throw ((e.code = 'INVALID_DOTENV_KEY'), e);
            }
            if (r) {
              let e = /* @__PURE__ */ Error('DECRYPTION_FAILED: Please check your DOTENV_KEY');
              throw ((e.code = 'DECRYPTION_FAILED'), e);
            }
            throw e;
          }
        }
        function A(e, t, n = {}) {
          let r = !!(n && n.debug),
            i = !!(n && n.override);
          if (typeof t != 'object') {
            let e = /* @__PURE__ */ Error(
              'OBJECT_REQUIRED: Please check the processEnv argument being passed to populate',
            );
            throw ((e.code = 'OBJECT_REQUIRED'), e);
          }
          for (let n of Object.keys(t))
            Object.prototype.hasOwnProperty.call(e, n)
              ? (i === !0 && (e[n] = t[n]),
                r &&
                  f(
                    i === !0
                      ? `"${n}" is already defined and WAS overwritten`
                      : `"${n}" is already defined and was NOT overwritten`,
                  ))
              : (e[n] = t[n]);
        }
        var P = {
          configDotenv: D,
          _configVault: C,
          _parseVault: l,
          config: O,
          decrypt: k,
          parse: c,
          populate: A,
        };
        ((t.exports.configDotenv = P.configDotenv),
          (t.exports._configVault = P._configVault),
          (t.exports._parseVault = P._parseVault),
          (t.exports.config = P.config),
          (t.exports.decrypt = P.decrypt),
          (t.exports.parse = P.parse),
          (t.exports.populate = P.populate),
          (t.exports = P));
      }),
      bs = H((e, t) => {
        t.exports = (e) => {
          let t = e.match(/^[ \t]*(?=\S)/gm);
          return t ? t.reduce((e, t) => Math.min(e, t.length), 1 / 0) : 0;
        };
      }),
      ws = H((e, t) => {
        var n = bs();
        t.exports = (e) => {
          let t = n(e);
          if (t === 0) return e;
          let r = RegExp(`^[ \\t]{${t}}`, 'gm');
          return e.replace(r, '');
        };
      }),
      Ci = H((e, t) => {
        t.exports = (e, t = 1, n) => {
          if (
            ((n = {
              indent: ' ',
              includeEmptyLines: !1,
              ...n,
            }),
            typeof e != 'string')
          )
            throw TypeError(`Expected \`input\` to be a \`string\`, got \`${typeof e}\``);
          if (typeof t != 'number')
            throw TypeError(`Expected \`count\` to be a \`number\`, got \`${typeof t}\``);
          if (typeof n.indent != 'string')
            throw TypeError(
              `Expected \`options.indent\` to be a \`string\`, got \`${typeof n.indent}\``,
            );
          if (t === 0) return e;
          let r = n.includeEmptyLines ? /^/gm : /^(?!\s*$)/gm;
          return e.replace(r, n.indent.repeat(t));
        };
      }),
      Cs = H((e, t) => {
        t.exports = ({ onlyFirst: e = !1 } = {}) => {
          let t = [
            '[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)',
            '(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-ntqry=><~]))',
          ].join('|');
          return new RegExp(t, e ? void 0 : 'g');
        };
      }),
      Oi = H((e, t) => {
        var n = Cs();
        t.exports = (e) => (typeof e == 'string' ? e.replace(n(), '') : e);
      }),
      As = H((e, t) => {
        ((t.exports = (e = {}) => {
          let t;
          if (e.repoUrl) t = e.repoUrl;
          else if (e.user && e.repo) t = `https://github.com/${e.user}/${e.repo}`;
          else
            throw Error(
              'You need to specify either the `repoUrl` option or both the `user` and `repo` options',
            );
          let n = new URL(`${t}/issues/new`);
          for (let t of [
            'body',
            'title',
            'labels',
            'template',
            'milestone',
            'assignee',
            'projects',
          ]) {
            let r = e[t];
            if (r !== void 0) {
              if (t === 'labels' || t === 'projects') {
                if (!Array.isArray(r)) throw TypeError(`The \`${t}\` option should be an array`);
                r = r.join(',');
              }
              n.searchParams.set(t, r);
            }
          }
          return n.toString();
        }),
          (t.exports.default = t.exports));
      }),
      qi = H((e, t) => {
        t.exports = (function () {
          function e(e, t, n, r, i) {
            return e < t || n < t ? (e > n ? n + 1 : e + 1) : r === i ? t : t + 1;
          }
          return function (t, n) {
            if (t === n) return 0;
            if (t.length > n.length) {
              var r = t;
              ((t = n), (n = r));
            }
            for (
              var i = t.length, a = n.length;
              i > 0 && t.charCodeAt(i - 1) === n.charCodeAt(a - 1);
            )
              (i--, a--);
            for (var o = 0; o < i && t.charCodeAt(o) === n.charCodeAt(o);) o++;
            if (((i -= o), (a -= o), i === 0 || a < 3)) return a;
            var s = 0,
              c,
              l,
              u,
              d,
              f,
              p,
              h,
              g,
              v,
              C,
              D,
              O,
              k = [];
            for (c = 0; c < i; c++) (k.push(c + 1), k.push(t.charCodeAt(o + c)));
            for (var A = k.length - 1; s < a - 3;)
              for (
                v = n.charCodeAt(o + (l = s)),
                  C = n.charCodeAt(o + (u = s + 1)),
                  D = n.charCodeAt(o + (d = s + 2)),
                  O = n.charCodeAt(o + (f = s + 3)),
                  p = s += 4,
                  c = 0;
                c < A;
                c += 2
              )
                ((h = k[c]),
                  (g = k[c + 1]),
                  (l = e(h, l, u, v, g)),
                  (u = e(l, u, d, C, g)),
                  (d = e(u, d, f, D, g)),
                  (p = e(d, f, p, O, g)),
                  (k[c] = p),
                  (f = d),
                  (d = u),
                  (u = l),
                  (l = h));
            for (; s < a;)
              for (v = n.charCodeAt(o + (l = s)), p = ++s, c = 0; c < A; c += 2)
                ((h = k[c]), (k[c] = p = e(h, l, p, v, k[c + 1])), (l = h));
            return p;
          };
        })();
      }),
      tf = {};
    (Gt(tf, {
      Debug: () => zn,
      Decimal: () => Te,
      Extensions: () => Qn,
      MetricsClient: () => kt,
      PrismaClientInitializationError: () => T,
      PrismaClientKnownRequestError: () => ee,
      PrismaClientRustPanicError: () => ce,
      PrismaClientUnknownRequestError: () => B,
      PrismaClientValidationError: () => te,
      Public: () => Jn,
      Sql: () => ae,
      createParam: () => ya,
      defineDmmfProperty: () => Ta,
      deserializeJsonResponse: () => wt,
      deserializeRawResult: () => Bn,
      dmmfToRuntimeDataModel: () => va,
      empty: () => Aa,
      getPrismaClient: () => lu,
      getRuntime: () => _n,
      join: () => Sa,
      makeStrictEnum: () => uu,
      makeTypedQueryFactory: () => Ra,
      objectEnumValues: () => En,
      raw: () => Ki,
      serializeJsonQuery: () => Cn,
      skip: () => Rn,
      sqltag: () => Yi,
      warnEnvConflicts: () => cu,
      warnOnce: () => nr,
    }),
      (module.exports = hu(tf)));
    var Qn = {};
    Gt(Qn, {
      defineExtension: () => Ro,
      getExtensionContext: () => Co,
    });
    function Ro(e) {
      return typeof e == 'function' ? e : (t) => t.$extends(e);
    }
    function Co(e) {
      return e;
    }
    var Jn = {};
    Gt(Jn, { validator: () => So });
    function So(...e) {
      return (e) => e;
    }
    function Qt(e) {
      return {
        ok: !1,
        error: e,
        map() {
          return Qt(e);
        },
        flatMap() {
          return Qt(e);
        },
      };
    }
    var Wn = class {
        constructor() {
          this.registeredErrors = [];
        }
        consumeError(e) {
          return this.registeredErrors[e];
        }
        registerNewError(e) {
          let t = 0;
          for (; this.registeredErrors[t] !== void 0;) t++;
          return ((this.registeredErrors[t] = { error: e }), t);
        }
      },
      Hn = (e) => {
        let t = new Wn(),
          n = be(t, e.transactionContext.bind(e)),
          r = {
            adapterName: e.adapterName,
            errorRegistry: t,
            queryRaw: be(t, e.queryRaw.bind(e)),
            executeRaw: be(t, e.executeRaw.bind(e)),
            provider: e.provider,
            transactionContext: async (...e) => (await n(...e)).map((e) => yu(t, e)),
          };
        return (
          e.getConnectionInfo && (r.getConnectionInfo = Eu(t, e.getConnectionInfo.bind(e))),
          r
        );
      },
      yu = (e, t) => {
        let n = be(e, t.startTransaction.bind(t));
        return {
          adapterName: t.adapterName,
          provider: t.provider,
          queryRaw: be(e, t.queryRaw.bind(t)),
          executeRaw: be(e, t.executeRaw.bind(t)),
          startTransaction: async (...t) => (await n(...t)).map((t) => bu(e, t)),
        };
      },
      bu = (e, t) => ({
        adapterName: t.adapterName,
        provider: t.provider,
        options: t.options,
        queryRaw: be(e, t.queryRaw.bind(t)),
        executeRaw: be(e, t.executeRaw.bind(t)),
        commit: be(e, t.commit.bind(t)),
        rollback: be(e, t.rollback.bind(t)),
      });
    function be(e, t) {
      return async (...n) => {
        try {
          return await t(...n);
        } catch (t) {
          return Qt({
            kind: 'GenericJs',
            id: e.registerNewError(t),
          });
        }
      };
    }
    function Eu(e, t) {
      return (...n) => {
        try {
          return t(...n);
        } catch (t) {
          return Qt({
            kind: 'GenericJs',
            id: e.registerNewError(t),
          });
        }
      };
    }
    var Mr = {};
    Gt(Mr, {
      $: () => _o,
      bgBlack: () => Iu,
      bgBlue: () => Du,
      bgCyan: () => Lu,
      bgGreen: () => ku,
      bgMagenta: () => Nu,
      bgRed: () => Ou,
      bgWhite: () => Fu,
      bgYellow: () => _u,
      black: () => Ru,
      blue: () => rt,
      bold: () => K,
      cyan: () => De,
      dim: () => ke,
      gray: () => Jt,
      green: () => Ve,
      grey: () => Au,
      hidden: () => vu,
      inverse: () => Pu,
      italic: () => xu,
      magenta: () => Cu,
      red: () => de,
      reset: () => wu,
      strikethrough: () => Tu,
      underline: () => X,
      white: () => Su,
      yellow: () => _e,
    });
    var Kn,
      Ao,
      Io,
      Oo,
      ko = !0;
    typeof process < 'u' &&
      (({ FORCE_COLOR: Kn, NODE_DISABLE_COLORS: Ao, NO_COLOR: Io, TERM: Oo } = process.env || {}),
      (ko = process.stdout && process.stdout.isTTY));
    var _o = { enabled: !Ao && Io == null && Oo !== 'dumb' && ((Kn != null && Kn !== '0') || ko) };
    function $(e, t) {
      let n = RegExp(`\\x1b\\[${t}m`, 'g'),
        r = `\x1B[${e}m`,
        i = `\x1B[${t}m`;
      return function (e) {
        return !_o.enabled || e == null
          ? e
          : r + (~('' + e).indexOf(i) ? e.replace(n, i + r) : e) + i;
      };
    }
    var wu = $(0, 0),
      K = $(1, 22),
      ke = $(2, 22),
      xu = $(3, 23),
      X = $(4, 24),
      Pu = $(7, 27),
      vu = $(8, 28),
      Tu = $(9, 29),
      Ru = $(30, 39),
      de = $(31, 39),
      Ve = $(32, 39),
      _e = $(33, 39),
      rt = $(34, 39),
      Cu = $(35, 39),
      De = $(36, 39),
      Su = $(37, 39),
      Jt = $(90, 39),
      Au = $(90, 39),
      Iu = $(40, 49),
      Ou = $(41, 49),
      ku = $(42, 49),
      _u = $(43, 49),
      Du = $(44, 49),
      Nu = $(45, 49),
      Lu = $(46, 49),
      Fu = $(47, 49),
      Mu = 100,
      Do = ['green', 'yellow', 'blue', 'magenta', 'cyan', 'red'],
      Wt = [],
      No = Date.now(),
      $u = 0,
      Yn = typeof process < 'u' ? process.env : {};
    ((globalThis.DEBUG ??= Yn.DEBUG ?? ''),
      (globalThis.DEBUG_COLORS ??= !Yn.DEBUG_COLORS || Yn.DEBUG_COLORS === 'true'));
    var Ht = {
      enable(e) {
        typeof e == 'string' && (globalThis.DEBUG = e);
      },
      disable() {
        let e = globalThis.DEBUG;
        return ((globalThis.DEBUG = ''), e);
      },
      enabled(e) {
        let t = globalThis.DEBUG.split(',').map((e) => e.replace(/[.+?^${}()|[\]\\]/g, '\\$&')),
          n = t.some((t) =>
            t === '' || t[0] === '-' ? !1 : e.match(RegExp(t.split('*').join('.*') + '$')),
          ),
          r = t.some((t) =>
            t === '' || t[0] !== '-' ? !1 : e.match(RegExp(t.slice(1).split('*').join('.*') + '$')),
          );
        return n && !r;
      },
      log: (...e) => {
        let [t, n, ...r] = e;
        (console.warn ?? console.log)(`${t} ${n}`, ...r);
      },
      formatters: {},
    };
    function qu(e) {
      let t = {
        color: Do[$u++ % Do.length],
        enabled: Ht.enabled(e),
        namespace: e,
        log: Ht.log,
        extend: () => {},
      };
      return new Proxy(
        (...e) => {
          let { enabled: n, namespace: r, color: i, log: a } = t;
          if (
            (e.length !== 0 && Wt.push([r, ...e]), Wt.length > Mu && Wt.shift(), Ht.enabled(r) || n)
          ) {
            let t = e.map((e) => (typeof e == 'string' ? e : Vu(e))),
              n = `+${Date.now() - No}ms`;
            ((No = Date.now()),
              globalThis.DEBUG_COLORS ? a(Mr[i](K(r)), ...t, Mr[i](n)) : a(r, ...t, n));
          }
        },
        {
          get: (e, n) => t[n],
          set: (e, n, r) => (t[n] = r),
        },
      );
    }
    var zn = new Proxy(qu, {
      get: (e, t) => Ht[t],
      set: (e, t, n) => (Ht[t] = n),
    });
    function Vu(e, t = 2) {
      let n = /* @__PURE__ */ new Set();
      return JSON.stringify(
        e,
        (e, t) => {
          if (typeof t == 'object' && t) {
            if (n.has(t)) return '[Circular *]';
            n.add(t);
          } else if (typeof t == 'bigint') return t.toString();
          return t;
        },
        t,
      );
    }
    function Lo(e = 7500) {
      let t = Wt.map(
        ([e, ...t]) =>
          `${e} ${t.map((e) => (typeof e == 'string' ? e : JSON.stringify(e))).join(' ')}`,
      ).join('\n');
      return t.length < e ? t : t.slice(-e);
    }
    function Fo() {
      Wt.length = 0;
    }
    var F = zn,
      Mo = _(__require('fs'));
    function Zn() {
      let e = process.env.PRISMA_QUERY_ENGINE_LIBRARY;
      if (!(e && Mo.default.existsSync(e)) && process.arch === 'ia32')
        throw Error(
          'The default query engine type (Node-API, "library") is currently not supported for 32bit Node. Please set `engineType = "binary"` in the "generator" block of your "schema.prisma" file (or use the environment variables "PRISMA_CLIENT_ENGINE_TYPE=binary" and/or "PRISMA_CLI_QUERY_ENGINE_TYPE=binary".)',
        );
    }
    var Xn =
        /* @__PURE__ */ 'darwin,darwin-arm64,debian-openssl-1.0.x,debian-openssl-1.1.x,debian-openssl-3.0.x,rhel-openssl-1.0.x,rhel-openssl-1.1.x,rhel-openssl-3.0.x,linux-arm64-openssl-1.1.x,linux-arm64-openssl-1.0.x,linux-arm64-openssl-3.0.x,linux-arm-openssl-1.1.x,linux-arm-openssl-1.0.x,linux-arm-openssl-3.0.x,linux-musl,linux-musl-openssl-3.0.x,linux-musl-arm64-openssl-1.1.x,linux-musl-arm64-openssl-3.0.x,linux-nixos,linux-static-x64,linux-static-arm64,windows,freebsd11,freebsd12,freebsd13,freebsd14,freebsd15,openbsd,netbsd,arm'.split(
          ',',
        ),
      $r = 'libquery_engine';
    function qr(e, t) {
      let n = t === 'url';
      return e.includes('windows')
        ? n
          ? 'query_engine.dll.node'
          : `query_engine-${e}.dll.node`
        : e.includes('darwin')
          ? n
            ? `${$r}.dylib.node`
            : `${$r}-${e}.dylib.node`
          : n
            ? `${$r}.so.node`
            : `${$r}-${e}.so.node`;
    }
    var jo = _(__require('child_process')),
      ii = _(__require('fs/promises')),
      Gr = _(__require('os')),
      Ne = Symbol.for('@ts-pattern/matcher'),
      ju = Symbol.for('@ts-pattern/isVariadic'),
      jr = '@ts-pattern/anonymous-select-key',
      ei = (e) => !!(e && typeof e == 'object'),
      Vr = (e) => e && !!e[Ne],
      xe = (e, t, n) => {
        if (Vr(e)) {
          let { matched: r, selections: i } = e[Ne]().match(t);
          return (r && i && Object.keys(i).forEach((e) => n(e, i[e])), r);
        }
        if (ei(e)) {
          if (!ei(t)) return !1;
          if (Array.isArray(e)) {
            if (!Array.isArray(t)) return !1;
            let r = [],
              i = [],
              a = [];
            for (let t of e.keys()) {
              let n = e[t];
              Vr(n) && n[ju] ? a.push(n) : a.length ? i.push(n) : r.push(n);
            }
            if (a.length) {
              if (a.length > 1)
                throw Error(
                  'Pattern error: Using `...P.array(...)` several times in a single pattern is not allowed.',
                );
              if (t.length < r.length + i.length) return !1;
              let e = t.slice(0, r.length),
                o = i.length === 0 ? [] : t.slice(-i.length),
                s = t.slice(r.length, i.length === 0 ? 1 / 0 : -i.length);
              return (
                r.every((t, r) => xe(t, e[r], n)) &&
                i.every((e, t) => xe(e, o[t], n)) &&
                (a.length === 0 || xe(a[0], s, n))
              );
            }
            return e.length === t.length && e.every((e, r) => xe(e, t[r], n));
          }
          return Reflect.ownKeys(e).every((r) => {
            let i = e[r];
            return (
              (r in t || (Vr((a = i)) && a[Ne]().matcherType === 'optional')) && xe(i, t[r], n)
            );
            var a;
          });
        }
        return Object.is(t, e);
      },
      Qe = (e) => {
        var t, n, r;
        return ei(e)
          ? Vr(e)
            ? ((r = e[Ne]()).getSelectionKeys?.call(r) ?? [])
            : Kt(Array.isArray(e) ? e : Object.values(e), Qe)
          : [];
      },
      Kt = (e, t) => e.reduce((e, n) => e.concat(t(n)), []);
    function me(e) {
      return Object.assign(e, {
        optional: () => Bu(e),
        and: (t) => j(e, t),
        or: (t) => Uu(e, t),
        select: (t) => (t === void 0 ? $o(e) : $o(t, e)),
      });
    }
    function Bu(e) {
      return me({
        [Ne]: () => ({
          match: (t) => {
            let n = {},
              r = (e, t) => {
                n[e] = t;
              };
            return t === void 0
              ? (Qe(e).forEach((e) => r(e, void 0)),
                {
                  matched: !0,
                  selections: n,
                })
              : {
                  matched: xe(e, t, r),
                  selections: n,
                };
          },
          getSelectionKeys: () => Qe(e),
          matcherType: 'optional',
        }),
      });
    }
    function j(...e) {
      return me({
        [Ne]: () => ({
          match: (t) => {
            let n = {},
              r = (e, t) => {
                n[e] = t;
              };
            return {
              matched: e.every((e) => xe(e, t, r)),
              selections: n,
            };
          },
          getSelectionKeys: () => Kt(e, Qe),
          matcherType: 'and',
        }),
      });
    }
    function Uu(...e) {
      return me({
        [Ne]: () => ({
          match: (t) => {
            let n = {},
              r = (e, t) => {
                n[e] = t;
              };
            return (
              Kt(e, Qe).forEach((e) => r(e, void 0)),
              {
                matched: e.some((e) => xe(e, t, r)),
                selections: n,
              }
            );
          },
          getSelectionKeys: () => Kt(e, Qe),
          matcherType: 'or',
        }),
      });
    }
    function I(e) {
      return { [Ne]: () => ({ match: (t) => ({ matched: !!e(t) }) }) };
    }
    function $o(...e) {
      let t = typeof e[0] == 'string' ? e[0] : void 0,
        n = e.length === 2 ? e[1] : typeof e[0] == 'string' ? void 0 : e[0];
      return me({
        [Ne]: () => ({
          match: (e) => {
            let r = { [t ?? jr]: e };
            return {
              matched:
                n === void 0 ||
                xe(n, e, (e, t) => {
                  r[e] = t;
                }),
              selections: r,
            };
          },
          getSelectionKeys: () => [t ?? jr].concat(n === void 0 ? [] : Qe(n)),
        }),
      });
    }
    function Ee(e) {
      return typeof e == 'number';
    }
    function je(e) {
      return typeof e == 'string';
    }
    function Be(e) {
      return typeof e == 'bigint';
    }
    var xf = me(
        I(function (e) {
          return !0;
        }),
      ),
      Ue = (e) =>
        Object.assign(me(e), {
          startsWith: (t) => {
            return Ue(j(e, ((n = t), I((e) => je(e) && e.startsWith(n)))));
            var n;
          },
          endsWith: (t) => {
            return Ue(j(e, ((n = t), I((e) => je(e) && e.endsWith(n)))));
            var n;
          },
          minLength: (t) => Ue(j(e, ((e) => I((t) => je(t) && t.length >= e))(t))),
          length: (t) => Ue(j(e, ((e) => I((t) => je(t) && t.length === e))(t))),
          maxLength: (t) => Ue(j(e, ((e) => I((t) => je(t) && t.length <= e))(t))),
          includes: (t) => {
            return Ue(j(e, ((n = t), I((e) => je(e) && e.includes(n)))));
            var n;
          },
          regex: (t) => {
            return Ue(j(e, ((n = t), I((e) => je(e) && !!e.match(n)))));
            var n;
          },
        }),
      Pf = Ue(I(je)),
      we = (e) =>
        Object.assign(me(e), {
          between: (t, n) => we(j(e, ((e, t) => I((n) => Ee(n) && e <= n && t >= n))(t, n))),
          lt: (t) => we(j(e, ((e) => I((t) => Ee(t) && t < e))(t))),
          gt: (t) => we(j(e, ((e) => I((t) => Ee(t) && t > e))(t))),
          lte: (t) => we(j(e, ((e) => I((t) => Ee(t) && t <= e))(t))),
          gte: (t) => we(j(e, ((e) => I((t) => Ee(t) && t >= e))(t))),
          int: () =>
            we(
              j(
                e,
                I((e) => Ee(e) && Number.isInteger(e)),
              ),
            ),
          finite: () =>
            we(
              j(
                e,
                I((e) => Ee(e) && Number.isFinite(e)),
              ),
            ),
          positive: () =>
            we(
              j(
                e,
                I((e) => Ee(e) && e > 0),
              ),
            ),
          negative: () =>
            we(
              j(
                e,
                I((e) => Ee(e) && e < 0),
              ),
            ),
        }),
      vf = we(I(Ee)),
      Ge = (e) =>
        Object.assign(me(e), {
          between: (t, n) => Ge(j(e, ((e, t) => I((n) => Be(n) && e <= n && t >= n))(t, n))),
          lt: (t) => Ge(j(e, ((e) => I((t) => Be(t) && t < e))(t))),
          gt: (t) => Ge(j(e, ((e) => I((t) => Be(t) && t > e))(t))),
          lte: (t) => Ge(j(e, ((e) => I((t) => Be(t) && t <= e))(t))),
          gte: (t) => Ge(j(e, ((e) => I((t) => Be(t) && t >= e))(t))),
          positive: () =>
            Ge(
              j(
                e,
                I((e) => Be(e) && e > 0),
              ),
            ),
          negative: () =>
            Ge(
              j(
                e,
                I((e) => Be(e) && e < 0),
              ),
            ),
        }),
      Tf = Ge(I(Be)),
      Rf = me(
        I(function (e) {
          return typeof e == 'boolean';
        }),
      ),
      Cf = me(
        I(function (e) {
          return typeof e == 'symbol';
        }),
      ),
      Sf = me(
        I(function (e) {
          return e == null;
        }),
      ),
      Af = me(
        I(function (e) {
          return e != null;
        }),
      ),
      ti = class extends Error {
        constructor(e) {
          let t;
          try {
            t = JSON.stringify(e);
          } catch {
            t = e;
          }
          (super(`Pattern matching error: no pattern matches value ${t}`),
            (this.input = void 0),
            (this.input = e));
        }
      },
      ri = {
        matched: !1,
        value: void 0,
      };
    function dt(e) {
      return new ni(e, ri);
    }
    var ni = class e {
        constructor(e, t) {
          ((this.input = void 0), (this.state = void 0), (this.input = e), (this.state = t));
        }
        with(...t) {
          if (this.state.matched) return this;
          let n = t[t.length - 1],
            r = [t[0]],
            i;
          t.length === 3 && typeof t[1] == 'function'
            ? (i = t[1])
            : t.length > 2 && r.push(...t.slice(1, t.length - 1));
          let a = !1,
            o = {},
            s = (e, t) => {
              ((a = !0), (o[e] = t));
            },
            c =
              !r.some((e) => xe(e, this.input, s)) || (i && !i(this.input))
                ? ri
                : {
                    matched: !0,
                    value: n(a ? (jr in o ? o[jr] : o) : this.input, this.input),
                  };
          return new e(this.input, c);
        }
        when(t, n) {
          if (this.state.matched) return this;
          let r = !!t(this.input);
          return new e(
            this.input,
            r
              ? {
                  matched: !0,
                  value: n(this.input, this.input),
                }
              : ri,
          );
        }
        otherwise(e) {
          return this.state.matched ? this.state.value : e(this.input);
        }
        exhaustive() {
          if (this.state.matched) return this.state.value;
          throw new ti(this.input);
        }
        run() {
          return this.exhaustive();
        }
        returnType() {
          return this;
        }
      },
      Bo = __require('util'),
      Gu = { warn: _e('prisma:warn') },
      Qu = { warn: () => !process.env.PRISMA_DISABLE_WARNINGS };
    function Br(e, ...t) {
      Qu.warn() && console.warn(`${Gu.warn} ${e}`, ...t);
    }
    var Ju = (0, Bo.promisify)(jo.default.exec),
      ne = F('prisma:get-platform'),
      Wu = ['1.0.x', '1.1.x', '3.0.x'];
    async function Uo() {
      let e = Gr.default.platform(),
        t = process.arch;
      if (e === 'freebsd') {
        let e = await Qr('freebsd-version');
        if (e && e.trim().length > 0) {
          let n = /^(\d+)\.?/.exec(e);
          if (n)
            return {
              platform: 'freebsd',
              targetDistro: `freebsd${n[1]}`,
              arch: t,
            };
        }
      }
      if (e !== 'linux')
        return {
          platform: e,
          arch: t,
        };
      let n = await Ku(),
        r = await nc(),
        { libssl: i } = await Zu(
          zu({
            arch: t,
            archFromUname: r,
            familyDistro: n.familyDistro,
          }),
        );
      return {
        platform: 'linux',
        libssl: i,
        arch: t,
        archFromUname: r,
        ...n,
      };
    }
    function Hu(e) {
      let t = /^ID="?([^"\n]*)"?$/im,
        n = /^ID_LIKE="?([^"\n]*)"?$/im,
        r = t.exec(e),
        i = (r && r[1] && r[1].toLowerCase()) || '',
        a = n.exec(e),
        o = dt({
          id: i,
          idLike: (a && a[1] && a[1].toLowerCase()) || '',
        })
          .with({ id: 'alpine' }, ({ id: e }) => ({
            targetDistro: 'musl',
            familyDistro: e,
            originalDistro: e,
          }))
          .with({ id: 'raspbian' }, ({ id: e }) => ({
            targetDistro: 'arm',
            familyDistro: 'debian',
            originalDistro: e,
          }))
          .with({ id: 'nixos' }, ({ id: e }) => ({
            targetDistro: 'nixos',
            originalDistro: e,
            familyDistro: 'nixos',
          }))
          .with({ id: 'debian' }, { id: 'ubuntu' }, ({ id: e }) => ({
            targetDistro: 'debian',
            familyDistro: 'debian',
            originalDistro: e,
          }))
          .with({ id: 'rhel' }, { id: 'centos' }, { id: 'fedora' }, ({ id: e }) => ({
            targetDistro: 'rhel',
            familyDistro: 'rhel',
            originalDistro: e,
          }))
          .when(
            ({ idLike: e }) => e.includes('debian') || e.includes('ubuntu'),
            ({ id: e }) => ({
              targetDistro: 'debian',
              familyDistro: 'debian',
              originalDistro: e,
            }),
          )
          .when(
            ({ idLike: e }) => i === 'arch' || e.includes('arch'),
            ({ id: e }) => ({
              targetDistro: 'debian',
              familyDistro: 'arch',
              originalDistro: e,
            }),
          )
          .when(
            ({ idLike: e }) =>
              e.includes('centos') ||
              e.includes('fedora') ||
              e.includes('rhel') ||
              e.includes('suse'),
            ({ id: e }) => ({
              targetDistro: 'rhel',
              familyDistro: 'rhel',
              originalDistro: e,
            }),
          )
          .otherwise(({ id: e }) => ({
            targetDistro: void 0,
            familyDistro: void 0,
            originalDistro: e,
          }));
      return (
        ne(`Found distro info:
${JSON.stringify(o, null, 2)}`),
        o
      );
    }
    async function Ku() {
      let e = '/etc/os-release';
      try {
        return Hu(await ii.default.readFile('/etc/os-release', { encoding: 'utf-8' }));
      } catch {
        return {
          targetDistro: void 0,
          familyDistro: void 0,
          originalDistro: void 0,
        };
      }
    }
    function Yu(e) {
      let t = /^OpenSSL\s(\d+\.\d+)\.\d+/.exec(e);
      if (t) return Go(`${t[1]}.x`);
    }
    function qo(e) {
      let t = /libssl\.so\.(\d)(\.\d)?/.exec(e);
      if (t) return Go(`${t[1]}${t[2] ?? '.0'}.x`);
    }
    function Go(e) {
      let t = (() => {
        if (Jo(e)) return e;
        let t = e.split('.');
        return ((t[1] = '0'), t.join('.'));
      })();
      if (Wu.includes(t)) return t;
    }
    function zu(e) {
      return dt(e)
        .with(
          { familyDistro: 'musl' },
          () => (ne('Trying platform-specific paths for "alpine"'), ['/lib', '/usr/lib']),
        )
        .with(
          { familyDistro: 'debian' },
          ({ archFromUname: e }) => (
            ne('Trying platform-specific paths for "debian" (and "ubuntu")'),
            [`/usr/lib/${e}-linux-gnu`, `/lib/${e}-linux-gnu`]
          ),
        )
        .with(
          { familyDistro: 'rhel' },
          () => (ne('Trying platform-specific paths for "rhel"'), ['/lib64', '/usr/lib64']),
        )
        .otherwise(
          ({ familyDistro: e, arch: t, archFromUname: n }) => (
            ne(`Don't know any platform-specific paths for "${e}" on ${t} (${n})`),
            []
          ),
        );
    }
    async function Zu(e) {
      let t = 'grep -v "libssl.so.0"',
        n = await Vo(e);
      if (n) {
        ne(`Found libssl.so file using platform-specific paths: ${n}`);
        let e = qo(n);
        if ((ne(`The parsed libssl version is: ${e}`), e))
          return {
            libssl: e,
            strategy: 'libssl-specific-path',
          };
      }
      ne('Falling back to "ldconfig" and other generic paths');
      let r = await Qr(
        'ldconfig -p | sed "s/.*=>s*//" | sed "s|.*/||" | grep libssl | sort | grep -v "libssl.so.0"',
      );
      if (((r ||= await Vo(['/lib64', '/usr/lib64', '/lib', '/usr/lib'])), r)) {
        ne(`Found libssl.so file using "ldconfig" or other generic paths: ${r}`);
        let e = qo(r);
        if ((ne(`The parsed libssl version is: ${e}`), e))
          return {
            libssl: e,
            strategy: 'ldconfig',
          };
      }
      let i = await Qr('openssl version -v');
      if (i) {
        ne(`Found openssl binary with version: ${i}`);
        let e = Yu(i);
        if ((ne(`The parsed openssl version is: ${e}`), e))
          return {
            libssl: e,
            strategy: 'openssl-binary',
          };
      }
      return (ne("Couldn't find any version of libssl or OpenSSL in the system"), {});
    }
    async function Vo(e) {
      for (let t of e) {
        let e = await Xu(t);
        if (e) return e;
      }
    }
    async function Xu(e) {
      try {
        return (await ii.default.readdir(e)).find(
          (e) => e.startsWith('libssl.so.') && !e.startsWith('libssl.so.0'),
        );
      } catch (e) {
        if (e.code === 'ENOENT') return;
        throw e;
      }
    }
    async function nt() {
      let { binaryTarget: e } = await Qo();
      return e;
    }
    function ec(e) {
      return e.binaryTarget !== void 0;
    }
    async function oi() {
      let { memoized: e, ...t } = await Qo();
      return t;
    }
    var Ur = {};
    async function Qo() {
      if (ec(Ur))
        return Promise.resolve({
          ...Ur,
          memoized: !0,
        });
      let e = await Uo(),
        t = tc(e);
      return (
        (Ur = {
          ...e,
          binaryTarget: t,
        }),
        {
          ...Ur,
          memoized: !1,
        }
      );
    }
    function tc(e) {
      let {
        platform: t,
        arch: n,
        archFromUname: r,
        libssl: i,
        targetDistro: a,
        familyDistro: o,
        originalDistro: s,
      } = e;
      t === 'linux' &&
        !['x64', 'arm64'].includes(n) &&
        Br(
          `Prisma only officially supports Linux on amd64 (x86_64) and arm64 (aarch64) system architectures (detected "${n}" instead). If you are using your own custom Prisma engines, you can ignore this warning, as long as you've compiled the engines for your system architecture "${r}".`,
        );
      let c = '1.1.x';
      t === 'linux' &&
        i === void 0 &&
        Br(`Prisma failed to detect the libssl/openssl version to use, and may not work as expected. Defaulting to "openssl-${c}".
${dt({ familyDistro: o })
  .with(
    { familyDistro: 'debian' },
    () =>
      "Please manually install OpenSSL via `apt-get update -y && apt-get install -y openssl` and try installing Prisma again. If you're running Prisma on Docker, add this command to your Dockerfile, or switch to an image that already has OpenSSL installed.",
  )
  .otherwise(() => 'Please manually install OpenSSL and try installing Prisma again.')}`);
      let l = 'debian';
      if (
        (t === 'linux' &&
          a === void 0 &&
          ne(`Distro is "${s}". Falling back to Prisma engines built for "${l}".`),
        t === 'darwin' && n === 'arm64')
      )
        return 'darwin-arm64';
      if (t === 'darwin') return 'darwin';
      if (t === 'win32') return 'windows';
      if (t === 'freebsd') return a;
      if (t === 'openbsd') return 'openbsd';
      if (t === 'netbsd') return 'netbsd';
      if (t === 'linux' && a === 'nixos') return 'linux-nixos';
      if (t === 'linux' && n === 'arm64')
        return `${a === 'musl' ? 'linux-musl-arm64' : 'linux-arm64'}-openssl-${i || c}`;
      if (t === 'linux' && n === 'arm') return `linux-arm-openssl-${i || c}`;
      if (t === 'linux' && a === 'musl') {
        let e = 'linux-musl';
        return !i || Jo(i) ? e : `${e}-openssl-${i}`;
      }
      return t === 'linux' && a && i
        ? `${a}-openssl-${i}`
        : (t !== 'linux' &&
            Br(
              `Prisma detected unknown OS "${t}" and may not work as expected. Defaulting to "linux".`,
            ),
          i ? `${l}-openssl-${i}` : a ? `${a}-openssl-${c}` : `${l}-openssl-${c}`);
    }
    async function rc(e) {
      try {
        return await e();
      } catch {
        return;
      }
    }
    function Qr(e) {
      return rc(async () => {
        let t = await Ju(e);
        return (ne(`Command "${e}" successfully returned "${t.stdout}"`), t.stdout);
      });
    }
    async function nc() {
      return typeof Gr.default.machine == 'function'
        ? Gr.default.machine()
        : (await Qr('uname -m'))?.trim();
    }
    function Jo(e) {
      return e.startsWith('1.');
    }
    var is = _(ns());
    function di(e) {
      return (0, is.default)(e, e, { fallback: X });
    }
    var uc = os(),
      mi = uc.version,
      pc = _(gi()),
      q = _(__require('path')),
      dc = _(gi()),
      lg = F('prisma:engines');
    function ss() {
      return q.default.join(__dirname, '../');
    }
    var ug = 'libquery-engine';
    (q.default.join(__dirname, '../query-engine-darwin'),
      q.default.join(__dirname, '../query-engine-darwin-arm64'),
      q.default.join(__dirname, '../query-engine-debian-openssl-1.0.x'),
      q.default.join(__dirname, '../query-engine-debian-openssl-1.1.x'),
      q.default.join(__dirname, '../query-engine-debian-openssl-3.0.x'),
      q.default.join(__dirname, '../query-engine-linux-static-x64'),
      q.default.join(__dirname, '../query-engine-linux-static-arm64'),
      q.default.join(__dirname, '../query-engine-rhel-openssl-1.0.x'),
      q.default.join(__dirname, '../query-engine-rhel-openssl-1.1.x'),
      q.default.join(__dirname, '../query-engine-rhel-openssl-3.0.x'),
      q.default.join(__dirname, '../libquery_engine-darwin.dylib.node'),
      q.default.join(__dirname, '../libquery_engine-darwin-arm64.dylib.node'),
      q.default.join(__dirname, '../libquery_engine-debian-openssl-1.0.x.so.node'),
      q.default.join(__dirname, '../libquery_engine-debian-openssl-1.1.x.so.node'),
      q.default.join(__dirname, '../libquery_engine-debian-openssl-3.0.x.so.node'),
      q.default.join(__dirname, '../libquery_engine-linux-arm64-openssl-1.0.x.so.node'),
      q.default.join(__dirname, '../libquery_engine-linux-arm64-openssl-1.1.x.so.node'),
      q.default.join(__dirname, '../libquery_engine-linux-arm64-openssl-3.0.x.so.node'),
      q.default.join(__dirname, '../libquery_engine-linux-musl.so.node'),
      q.default.join(__dirname, '../libquery_engine-linux-musl-openssl-3.0.x.so.node'),
      q.default.join(__dirname, '../libquery_engine-rhel-openssl-1.0.x.so.node'),
      q.default.join(__dirname, '../libquery_engine-rhel-openssl-1.1.x.so.node'),
      q.default.join(__dirname, '../libquery_engine-rhel-openssl-3.0.x.so.node'),
      q.default.join(__dirname, '../query_engine-windows.dll.node'));
    var hi = _(__require('fs')),
      as = F('chmodPlusX');
    function yi(e) {
      if (process.platform === 'win32') return;
      let t = hi.default.statSync(e),
        n = t.mode | 73;
      if (t.mode === n) {
        as(`Execution permissions of ${e} are fine`);
        return;
      }
      let r = n.toString(8).slice(-3);
      (as(`Have to call chmodPlusX on ${e}`), hi.default.chmodSync(e, r));
    }
    function bi(e) {
      let t = e.e,
        n = (e) => `Prisma cannot find the required \`${e}\` system library in your system`,
        r = t.message.includes('cannot open shared object file'),
        i = `Please refer to the documentation about Prisma's system requirements: ${di('https://pris.ly/d/system-requirements')}`;
      return `${`Unable to require(\`${ke(e.id)}\`).`}
${dt({
  message: t.message,
  code: t.code,
})
  .with({ code: 'ENOENT' }, () => 'File does not exist.')
  .when(
    ({ message: e }) => r && e.includes('libz'),
    () => `${n('libz')}. Please install it and try again.`,
  )
  .when(
    ({ message: e }) => r && e.includes('libgcc_s'),
    () => `${n('libgcc_s')}. Please install it and try again.`,
  )
  .when(
    ({ message: e }) => r && e.includes('libssl'),
    () => {
      let t = e.platformInfo.libssl ? `openssl-${e.platformInfo.libssl}` : 'openssl';
      return `${n('libssl')}. Please install ${t} and try again.`;
    },
  )
  .when(
    ({ message: e }) => e.includes('GLIBC'),
    () =>
      `Prisma has detected an incompatible version of the \`glibc\` C standard library installed in your system. This probably means your system may be too old to run Prisma. ${i}`,
  )
  .when(
    ({ message: t }) => e.platformInfo.platform === 'linux' && t.includes('symbol not found'),
    () =>
      `The Prisma engines are not compatible with your system ${e.platformInfo.originalDistro} on (${e.platformInfo.archFromUname}) which uses the \`${e.platformInfo.binaryTarget}\` binaryTarget by default. ${i}`,
  )
  .otherwise(() => `The Prisma engines do not seem to be compatible with your system. ${i}`)}

Details: ${t.message}`;
    }
    var vi = _(ds()),
      Kr = _(__require('fs')),
      gt = _(__require('path'));
    function ms(e) {
      let t = e.ignoreProcessEnv ? {} : process.env,
        n = (r) =>
          r.match(/(.?\${(?:[a-zA-Z0-9_]+)?})/g)?.reduce(function (r, i) {
            let a = /(.?)\${([a-zA-Z0-9_]+)?}/g.exec(i);
            if (!a) return r;
            let o = a[1],
              s,
              c;
            if (o === '\\') ((c = a[0]), (s = c.replace('\\$', '$')));
            else {
              let r = a[2];
              ((c = a[0].substring(o.length)),
                (s = Object.hasOwnProperty.call(t, r) ? t[r] : e.parsed[r] || ''),
                (s = n(s)));
            }
            return r.replace(c, s);
          }, r) ?? r;
      for (let r in e.parsed) {
        let i = Object.hasOwnProperty.call(t, r) ? t[r] : e.parsed[r];
        e.parsed[r] = n(i);
      }
      for (let n in e.parsed) t[n] = e.parsed[n];
      return e;
    }
    var Pi = F('prisma:tryLoadEnv');
    function Zt({ rootEnvPath: e, schemaEnvPath: t }, n = { conflictCheck: 'none' }) {
      let r = fs(e);
      n.conflictCheck !== 'none' && Ac(r, t, n.conflictCheck);
      let i = null;
      return (
        gs(r?.path, t) || (i = fs(t)),
        !r && !i && Pi('No Environment variables loaded'),
        i?.dotenvResult.error
          ? console.error(de(K('Schema Env Error: ')) + i.dotenvResult.error)
          : {
              message: [r?.message, i?.message].filter(Boolean).join('\n'),
              parsed: {
                ...r?.dotenvResult?.parsed,
                ...i?.dotenvResult?.parsed,
              },
            }
      );
    }
    function Ac(e, t, n) {
      let r = e?.dotenvResult.parsed,
        i = !gs(e?.path, t);
      if (r && t && i && Kr.default.existsSync(t)) {
        let i = vi.default.parse(Kr.default.readFileSync(t)),
          a = [];
        for (let e in i) r[e] === i[e] && a.push(e);
        if (a.length > 0) {
          let r = gt.default.relative(process.cwd(), e.path),
            i = gt.default.relative(process.cwd(), t);
          if (n === 'error') {
            let e = `There is a conflict between env var${a.length > 1 ? 's' : ''} in ${X(r)} and ${X(i)}
Conflicting env vars:
${a.map((e) => `  ${K(e)}`).join('\n')}

We suggest to move the contents of ${X(i)} to ${X(r)} to consolidate your env vars.
`;
            throw Error(e);
          }
          if (n === 'warn') {
            let e = `Conflict for env var${a.length > 1 ? 's' : ''} ${a.map((e) => K(e)).join(', ')} in ${X(r)} and ${X(i)}
Env vars from ${X(i)} overwrite the ones from ${X(r)}
      `;
            console.warn(`${_e('warn(prisma)')} ${e}`);
          }
        }
      }
    }
    function fs(e) {
      return Ic(e)
        ? (Pi(`Environment variables loaded from ${e}`),
          {
            dotenvResult: ms(
              vi.default.config({
                path: e,
                debug: process.env.DOTENV_CONFIG_DEBUG ? !0 : void 0,
              }),
            ),
            message: ke(
              `Environment variables loaded from ${gt.default.relative(process.cwd(), e)}`,
            ),
            path: e,
          })
        : (Pi(`Environment variables not found at ${e}`), null);
    }
    function gs(e, t) {
      return e && t && gt.default.resolve(e) === gt.default.resolve(t);
    }
    function Ic(e) {
      return !!(e && Kr.default.existsSync(e));
    }
    var hs = 'library';
    function ht(e) {
      return (
        Oc() ||
        (e?.config.engineType === 'library'
          ? 'library'
          : e?.config.engineType === 'binary'
            ? 'binary'
            : e?.config.engineType === 'client'
              ? 'client'
              : hs)
      );
    }
    function Oc() {
      let e = process.env.PRISMA_CLIENT_ENGINE_TYPE;
      return e === 'library'
        ? 'library'
        : e === 'binary'
          ? 'binary'
          : e === 'client'
            ? 'client'
            : void 0;
    }
    var xs = 'prisma+postgres',
      Yr = `${xs}:`;
    function Ti(e) {
      return e?.startsWith(`${Yr}//`) ?? !1;
    }
    var Xt;
    ((e) => {
      let t;
      ((e) => (
        (e.findUnique = 'findUnique'),
        (e.findUniqueOrThrow = 'findUniqueOrThrow'),
        (e.findFirst = 'findFirst'),
        (e.findFirstOrThrow = 'findFirstOrThrow'),
        (e.findMany = 'findMany'),
        (e.create = 'create'),
        (e.createMany = 'createMany'),
        (e.createManyAndReturn = 'createManyAndReturn'),
        (e.update = 'update'),
        (e.updateMany = 'updateMany'),
        (e.updateManyAndReturn = 'updateManyAndReturn'),
        (e.upsert = 'upsert'),
        (e.delete = 'delete'),
        (e.deleteMany = 'deleteMany'),
        (e.groupBy = 'groupBy'),
        (e.count = 'count'),
        (e.aggregate = 'aggregate'),
        (e.findRaw = 'findRaw'),
        (e.aggregateRaw = 'aggregateRaw')
      ))((e.ModelAction ||= {}));
    })((Xt ||= {}));
    var er = _(__require('path'));
    function Ri(e) {
      return er.default.sep === er.default.posix.sep
        ? e
        : e.split(er.default.sep).join(er.default.posix.sep);
    }
    var vs = _(Ci());
    function Ai(e) {
      return String(new Si(e));
    }
    var Si = class {
      constructor(e) {
        this.config = e;
      }
      toString() {
        let { config: e } = this,
          t = e.provider.fromEnvVar ? `env("${e.provider.fromEnvVar}")` : e.provider.value,
          n = JSON.parse(
            JSON.stringify({
              provider: t,
              binaryTargets: _c(e.binaryTargets),
            }),
          );
        return `generator ${e.name} {
${(0, vs.default)(Dc(n), 2)}
}`;
      }
    };
    function _c(e) {
      let t;
      if (e.length > 0) {
        let n = e.find((e) => e.fromEnvVar !== null);
        t = n ? `env("${n.fromEnvVar}")` : e.map((e) => (e.native ? 'native' : e.value));
      } else t = void 0;
      return t;
    }
    function Dc(e) {
      let t = Object.keys(e).reduce((e, t) => Math.max(e, t.length), 0);
      return Object.entries(e)
        .map(([e, n]) => `${e.padEnd(t)} = ${Nc(n)}`)
        .join('\n');
    }
    function Nc(e) {
      return JSON.parse(
        JSON.stringify(e, (e, t) =>
          Array.isArray(t) ? `[${t.map((e) => JSON.stringify(e)).join(', ')}]` : JSON.stringify(t),
        ),
      );
    }
    var rr = {};
    Gt(rr, {
      error: () => Mc,
      info: () => Fc,
      log: () => Lc,
      query: () => $c,
      should: () => Ts,
      tags: () => tr,
      warn: () => Ii,
    });
    var tr = {
        error: de('prisma:error'),
        warn: _e('prisma:warn'),
        info: De('prisma:info'),
        query: rt('prisma:query'),
      },
      Ts = { warn: () => !process.env.PRISMA_DISABLE_WARNINGS };
    function Lc(...e) {
      console.log(...e);
    }
    function Ii(e, ...t) {
      Ts.warn() && console.warn(`${tr.warn} ${e}`, ...t);
    }
    function Fc(e, ...t) {
      console.info(`${tr.info} ${e}`, ...t);
    }
    function Mc(e, ...t) {
      console.error(`${tr.error} ${e}`, ...t);
    }
    function $c(e, ...t) {
      console.log(`${tr.query} ${e}`, ...t);
    }
    function zr(e, t) {
      if (!e)
        throw Error(
          `${t}. This should never happen. If you see this error, please, open an issue at https://pris.ly/prisma-prisma-bug-report`,
        );
    }
    function Fe(e, t) {
      throw Error(t);
    }
    function ki(e, t) {
      return Object.prototype.hasOwnProperty.call(e, t);
    }
    var _i = (e, t) => e.reduce((e, n) => ((e[t(n)] = n), e), {});
    function yt(e, t) {
      let n = {};
      for (let r of Object.keys(e)) n[r] = t(e[r], r);
      return n;
    }
    function Di(e, t) {
      if (e.length === 0) return;
      let n = e[0];
      for (let r = 1; r < e.length; r++) t(n, e[r]) < 0 && (n = e[r]);
      return n;
    }
    function w(e, t) {
      Object.defineProperty(e, 'name', {
        value: t,
        configurable: !0,
      });
    }
    var Is = /* @__PURE__ */ new Set(),
      nr = (e, t, ...n) => {
        Is.has(e) || (Is.add(e), Ii(t, ...n));
      },
      T = class e extends Error {
        constructor(t, n, r) {
          (super(t),
            (this.name = 'PrismaClientInitializationError'),
            (this.clientVersion = n),
            (this.errorCode = r),
            Error.captureStackTrace(e));
        }
        get [Symbol.toStringTag]() {
          return 'PrismaClientInitializationError';
        }
      };
    w(T, 'PrismaClientInitializationError');
    var ee = class extends Error {
      constructor(e, { code: t, clientVersion: n, meta: r, batchRequestIdx: i }) {
        (super(e),
          (this.name = 'PrismaClientKnownRequestError'),
          (this.code = t),
          (this.clientVersion = n),
          (this.meta = r),
          Object.defineProperty(this, 'batchRequestIdx', {
            value: i,
            enumerable: !1,
            writable: !0,
          }));
      }
      get [Symbol.toStringTag]() {
        return 'PrismaClientKnownRequestError';
      }
    };
    w(ee, 'PrismaClientKnownRequestError');
    var ce = class extends Error {
      constructor(e, t) {
        (super(e), (this.name = 'PrismaClientRustPanicError'), (this.clientVersion = t));
      }
      get [Symbol.toStringTag]() {
        return 'PrismaClientRustPanicError';
      }
    };
    w(ce, 'PrismaClientRustPanicError');
    var B = class extends Error {
      constructor(e, { clientVersion: t, batchRequestIdx: n }) {
        (super(e),
          (this.name = 'PrismaClientUnknownRequestError'),
          (this.clientVersion = t),
          Object.defineProperty(this, 'batchRequestIdx', {
            value: n,
            writable: !0,
            enumerable: !1,
          }));
      }
      get [Symbol.toStringTag]() {
        return 'PrismaClientUnknownRequestError';
      }
    };
    w(B, 'PrismaClientUnknownRequestError');
    var te = class extends Error {
      constructor(e, { clientVersion: t }) {
        (super(e), (this.name = 'PrismaClientValidationError'), (this.clientVersion = t));
      }
      get [Symbol.toStringTag]() {
        return 'PrismaClientValidationError';
      }
    };
    w(te, 'PrismaClientValidationError');
    var bt = 9e15,
      Ye = 1e9,
      Ni = '0123456789abcdef',
      rn =
        '2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058',
      nn =
        '3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789',
      Li = {
        precision: 20,
        rounding: 4,
        modulo: 1,
        toExpNeg: -7,
        toExpPos: 21,
        minE: -bt,
        maxE: bt,
        crypto: !1,
      },
      Ds,
      Me,
      E = !0,
      sn = '[DecimalError] ',
      Ke = sn + 'Invalid argument: ',
      Ns = sn + 'Precision limit exceeded',
      Ls = sn + 'crypto unavailable',
      Fs = '[object Decimal]',
      re = Math.floor,
      Q = Math.pow,
      Vc = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i,
      jc = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i,
      Bc = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i,
      Ms = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      ge = 1e7,
      b = 7,
      Uc = 9007199254740991,
      Gc = rn.length - 1,
      Fi = nn.length - 1,
      m = { toStringTag: Fs };
    ((m.absoluteValue = m.abs =
      function () {
        var e = new this.constructor(this);
        return (e.s < 0 && (e.s = 1), y(e));
      }),
      (m.ceil = function () {
        return y(new this.constructor(this), this.e + 1, 2);
      }),
      (m.clampedTo = m.clamp =
        function (e, t) {
          var n,
            r = this,
            i = r.constructor;
          if (((e = new i(e)), (t = new i(t)), !e.s || !t.s)) return new i(NaN);
          if (e.gt(t)) throw Error(Ke + t);
          return ((n = r.cmp(e)), n < 0 ? e : r.cmp(t) > 0 ? t : new i(r));
        }),
      (m.comparedTo = m.cmp =
        function (e) {
          var t,
            n,
            r,
            i,
            a = this,
            o = a.d,
            s = (e = new a.constructor(e)).d,
            c = a.s,
            l = e.s;
          if (!o || !s) return !c || !l ? NaN : c === l ? (o === s ? 0 : !o ^ (c < 0) ? 1 : -1) : c;
          if (!o[0] || !s[0]) return o[0] ? c : s[0] ? -l : 0;
          if (c !== l) return c;
          if (a.e !== e.e) return (a.e > e.e) ^ (c < 0) ? 1 : -1;
          for (r = o.length, i = s.length, t = 0, n = r < i ? r : i; t < n; ++t)
            if (o[t] !== s[t]) return (o[t] > s[t]) ^ (c < 0) ? 1 : -1;
          return r === i ? 0 : (r > i) ^ (c < 0) ? 1 : -1;
        }),
      (m.cosine = m.cos =
        function () {
          var e,
            t,
            n = this,
            r = n.constructor;
          return n.d
            ? n.d[0]
              ? ((e = r.precision),
                (t = r.rounding),
                (r.precision = e + Math.max(n.e, n.sd()) + b),
                (r.rounding = 1),
                (n = Qc(r, Bs(r, n))),
                (r.precision = e),
                (r.rounding = t),
                y(Me == 2 || Me == 3 ? n.neg() : n, e, t, !0))
              : new r(1)
            : new r(NaN);
        }),
      (m.cubeRoot = m.cbrt =
        function () {
          var e,
            t,
            n,
            r,
            i,
            a,
            o,
            s,
            c,
            l,
            u = this,
            d = u.constructor;
          if (!u.isFinite() || u.isZero()) return new d(u);
          for (
            E = !1,
              a = u.s * Q(u.s * u, 1 / 3),
              !a || Math.abs(a) == 1 / 0
                ? ((n = Y(u.d)),
                  (e = u.e),
                  (a = (e - n.length + 1) % 3) && (n += a == 1 || a == -2 ? '0' : '00'),
                  (a = Q(n, 1 / 3)),
                  (e = re((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2))),
                  a == 1 / 0
                    ? (n = '5e' + e)
                    : ((n = a.toExponential()), (n = n.slice(0, n.indexOf('e') + 1) + e)),
                  (r = new d(n)),
                  (r.s = u.s))
                : (r = new d(a.toString())),
              o = (e = d.precision) + 3;
            ;
          )
            if (
              ((s = r),
              (c = s.times(s).times(s)),
              (l = c.plus(u)),
              (r = M(l.plus(u).times(s), l.plus(c), o + 2, 1)),
              Y(s.d).slice(0, o) === (n = Y(r.d)).slice(0, o))
            ) {
              if (((n = n.slice(o - 3, o + 1)), n == '9999' || (!i && n == '4999'))) {
                if (!i && (y(s, e + 1, 0), s.times(s).times(s).eq(u))) {
                  r = s;
                  break;
                }
                ((o += 4), (i = 1));
              } else {
                (!+n || (!+n.slice(1) && n.charAt(0) == '5')) &&
                  (y(r, e + 1, 1), (t = !r.times(r).times(r).eq(u)));
                break;
              }
            }
          return ((E = !0), y(r, e, d.rounding, t));
        }),
      (m.decimalPlaces = m.dp =
        function () {
          var e,
            t = this.d,
            n = NaN;
          if (t) {
            if (((e = t.length - 1), (n = (e - re(this.e / b)) * b), (e = t[e]), e))
              for (; e % 10 == 0; e /= 10) n--;
            n < 0 && (n = 0);
          }
          return n;
        }),
      (m.dividedBy = m.div =
        function (e) {
          return M(this, new this.constructor(e));
        }),
      (m.dividedToIntegerBy = m.divToInt =
        function (e) {
          var t = this,
            n = t.constructor;
          return y(M(t, new n(e), 0, 1, 1), n.precision, n.rounding);
        }),
      (m.equals = m.eq =
        function (e) {
          return this.cmp(e) === 0;
        }),
      (m.floor = function () {
        return y(new this.constructor(this), this.e + 1, 3);
      }),
      (m.greaterThan = m.gt =
        function (e) {
          return this.cmp(e) > 0;
        }),
      (m.greaterThanOrEqualTo = m.gte =
        function (e) {
          var t = this.cmp(e);
          return t == 1 || t === 0;
        }),
      (m.hyperbolicCosine = m.cosh =
        function () {
          var e,
            t,
            n,
            r,
            i,
            a = this,
            o = a.constructor,
            s = new o(1);
          if (!a.isFinite()) return new o(a.s ? 1 / 0 : NaN);
          if (a.isZero()) return s;
          ((n = o.precision),
            (r = o.rounding),
            (o.precision = n + Math.max(a.e, a.sd()) + 4),
            (o.rounding = 1),
            (i = a.d.length),
            i < 32
              ? ((e = Math.ceil(i / 3)), (t = (1 / ln(4, e)).toString()))
              : ((e = 16), (t = '2.3283064365386962890625e-10')),
            (a = Et(o, 1, a.times(t), new o(1), !0)));
          for (var c, l = e, u = new o(8); l--;)
            ((c = a.times(a)), (a = s.minus(c.times(u.minus(c.times(u))))));
          return y(a, (o.precision = n), (o.rounding = r), !0);
        }),
      (m.hyperbolicSine = m.sinh =
        function () {
          var e,
            t,
            n,
            r,
            i = this,
            a = i.constructor;
          if (!i.isFinite() || i.isZero()) return new a(i);
          if (
            ((t = a.precision),
            (n = a.rounding),
            (a.precision = t + Math.max(i.e, i.sd()) + 4),
            (a.rounding = 1),
            (r = i.d.length),
            r < 3)
          )
            i = Et(a, 2, i, i, !0);
          else {
            ((e = 1.4 * Math.sqrt(r)),
              (e = e > 16 ? 16 : e | 0),
              (i = i.times(1 / ln(5, e))),
              (i = Et(a, 2, i, i, !0)));
            for (var o, s = new a(5), c = new a(16), l = new a(20); e--;)
              ((o = i.times(i)), (i = i.times(s.plus(o.times(c.times(o).plus(l))))));
          }
          return ((a.precision = t), (a.rounding = n), y(i, t, n, !0));
        }),
      (m.hyperbolicTangent = m.tanh =
        function () {
          var e,
            t,
            n = this,
            r = n.constructor;
          return n.isFinite()
            ? n.isZero()
              ? new r(n)
              : ((e = r.precision),
                (t = r.rounding),
                (r.precision = e + 7),
                (r.rounding = 1),
                M(n.sinh(), n.cosh(), (r.precision = e), (r.rounding = t)))
            : new r(n.s);
        }),
      (m.inverseCosine = m.acos =
        function () {
          var e = this,
            t = e.constructor,
            n = e.abs().cmp(1),
            r = t.precision,
            i = t.rounding;
          return n === -1
            ? e.isZero()
              ? Pe(t, r + 4, i).times(0.5)
              : ((t.precision = r + 6),
                (t.rounding = 1),
                (e = new t(1).minus(e).div(e.plus(1)).sqrt().atan()),
                (t.precision = r),
                (t.rounding = i),
                e.times(2))
            : n === 0
              ? e.isNeg()
                ? Pe(t, r, i)
                : new t(0)
              : new t(NaN);
        }),
      (m.inverseHyperbolicCosine = m.acosh =
        function () {
          var e,
            t,
            n = this,
            r = n.constructor;
          return n.lte(1)
            ? new r(n.eq(1) ? 0 : NaN)
            : n.isFinite()
              ? ((e = r.precision),
                (t = r.rounding),
                (r.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4),
                (r.rounding = 1),
                (E = !1),
                (n = n.times(n).minus(1).sqrt().plus(n)),
                (E = !0),
                (r.precision = e),
                (r.rounding = t),
                n.ln())
              : new r(n);
        }),
      (m.inverseHyperbolicSine = m.asinh =
        function () {
          var e,
            t,
            n = this,
            r = n.constructor;
          return !n.isFinite() || n.isZero()
            ? new r(n)
            : ((e = r.precision),
              (t = r.rounding),
              (r.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6),
              (r.rounding = 1),
              (E = !1),
              (n = n.times(n).plus(1).sqrt().plus(n)),
              (E = !0),
              (r.precision = e),
              (r.rounding = t),
              n.ln());
        }),
      (m.inverseHyperbolicTangent = m.atanh =
        function () {
          var e,
            t,
            n,
            r,
            i = this,
            a = i.constructor;
          return i.isFinite()
            ? i.e >= 0
              ? new a(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN)
              : ((e = a.precision),
                (t = a.rounding),
                (r = i.sd()),
                Math.max(r, e) < 2 * -i.e - 1
                  ? y(new a(i), e, t, !0)
                  : ((a.precision = n = r - i.e),
                    (i = M(i.plus(1), new a(1).minus(i), n + e, 1)),
                    (a.precision = e + 4),
                    (a.rounding = 1),
                    (i = i.ln()),
                    (a.precision = e),
                    (a.rounding = t),
                    i.times(0.5)))
            : new a(NaN);
        }),
      (m.inverseSine = m.asin =
        function () {
          var e,
            t,
            n,
            r,
            i = this,
            a = i.constructor;
          return i.isZero()
            ? new a(i)
            : ((t = i.abs().cmp(1)),
              (n = a.precision),
              (r = a.rounding),
              t === -1
                ? ((a.precision = n + 6),
                  (a.rounding = 1),
                  (i = i.div(new a(1).minus(i.times(i)).sqrt().plus(1)).atan()),
                  (a.precision = n),
                  (a.rounding = r),
                  i.times(2))
                : t === 0
                  ? ((e = Pe(a, n + 4, r).times(0.5)), (e.s = i.s), e)
                  : new a(NaN));
        }),
      (m.inverseTangent = m.atan =
        function () {
          var e,
            t,
            n,
            r,
            i,
            a,
            o,
            s,
            c,
            l = this,
            u = l.constructor,
            d = u.precision,
            f = u.rounding;
          if (l.isFinite()) {
            if (l.isZero()) return new u(l);
            if (l.abs().eq(1) && d + 4 <= Fi)
              return ((o = Pe(u, d + 4, f).times(0.25)), (o.s = l.s), o);
          } else {
            if (!l.s) return new u(NaN);
            if (d + 4 <= Fi) return ((o = Pe(u, d + 4, f).times(0.5)), (o.s = l.s), o);
          }
          for (
            u.precision = s = d + 10, u.rounding = 1, n = Math.min(28, (s / b + 2) | 0), e = n;
            e;
            --e
          )
            l = l.div(l.times(l).plus(1).sqrt().plus(1));
          for (E = !1, t = Math.ceil(s / b), r = 1, c = l.times(l), o = new u(l), i = l; e !== -1;)
            if (
              ((i = i.times(c)),
              (a = o.minus(i.div((r += 2)))),
              (i = i.times(c)),
              (o = a.plus(i.div((r += 2)))),
              o.d[t] !== void 0)
            )
              for (e = t; o.d[e] === a.d[e] && e--;);
          return (
            n && (o = o.times(2 << (n - 1))),
            (E = !0),
            y(o, (u.precision = d), (u.rounding = f), !0)
          );
        }),
      (m.isFinite = function () {
        return !!this.d;
      }),
      (m.isInteger = m.isInt =
        function () {
          return !!this.d && re(this.e / b) > this.d.length - 2;
        }),
      (m.isNaN = function () {
        return !this.s;
      }),
      (m.isNegative = m.isNeg =
        function () {
          return this.s < 0;
        }),
      (m.isPositive = m.isPos =
        function () {
          return this.s > 0;
        }),
      (m.isZero = function () {
        return !!this.d && this.d[0] === 0;
      }),
      (m.lessThan = m.lt =
        function (e) {
          return this.cmp(e) < 0;
        }),
      (m.lessThanOrEqualTo = m.lte =
        function (e) {
          return this.cmp(e) < 1;
        }),
      (m.logarithm = m.log =
        function (e) {
          var t,
            n,
            r,
            i,
            a,
            o,
            s,
            c,
            l = this,
            u = l.constructor,
            d = u.precision,
            f = u.rounding,
            p = 5;
          if (e == null) ((e = new u(10)), (t = !0));
          else {
            if (((e = new u(e)), (n = e.d), e.s < 0 || !n || !n[0] || e.eq(1))) return new u(NaN);
            t = e.eq(10);
          }
          if (((n = l.d), l.s < 0 || !n || !n[0] || l.eq(1)))
            return new u(n && !n[0] ? -1 / 0 : l.s == 1 ? (n ? 0 : 1 / 0) : NaN);
          if (t) {
            if (n.length > 1) a = !0;
            else {
              for (i = n[0]; i % 10 == 0;) i /= 10;
              a = i !== 1;
            }
          }
          if (
            ((E = !1),
            (s = d + p),
            (o = He(l, s)),
            (r = t ? on(u, s + 10) : He(e, s)),
            (c = M(o, r, s, 1)),
            ir(c.d, (i = d), f))
          )
            do
              if (
                ((s += 10),
                (o = He(l, s)),
                (r = t ? on(u, s + 10) : He(e, s)),
                (c = M(o, r, s, 1)),
                !a)
              ) {
                +Y(c.d).slice(i + 1, i + 15) + 1 == 0x5af3107a4000 && (c = y(c, d + 1, 0));
                break;
              }
            while (ir(c.d, (i += 10), f));
          return ((E = !0), y(c, d, f));
        }),
      (m.minus = m.sub =
        function (e) {
          var t,
            n,
            r,
            i,
            a,
            o,
            s,
            c,
            l,
            u,
            d,
            f,
            p = this,
            h = p.constructor;
          if (((e = new h(e)), !p.d || !e.d))
            return (
              !p.s || !e.s
                ? (e = new h(NaN))
                : p.d
                  ? (e.s = -e.s)
                  : (e = new h(e.d || p.s !== e.s ? p : NaN)),
              e
            );
          if (p.s != e.s) return ((e.s = -e.s), p.plus(e));
          if (((l = p.d), (f = e.d), (s = h.precision), (c = h.rounding), !l[0] || !f[0])) {
            if (f[0]) e.s = -e.s;
            else if (l[0]) e = new h(p);
            else return new h(c === 3 ? -0 : 0);
            return E ? y(e, s, c) : e;
          }
          if (((n = re(e.e / b)), (u = re(p.e / b)), (l = l.slice()), (a = u - n), a)) {
            for (
              d = a < 0,
                d ? ((t = l), (a = -a), (o = f.length)) : ((t = f), (n = u), (o = l.length)),
                r = Math.max(Math.ceil(s / b), o) + 2,
                a > r && ((a = r), (t.length = 1)),
                t.reverse(),
                r = a;
              r--;
            )
              t.push(0);
            t.reverse();
          } else {
            for (r = l.length, o = f.length, d = r < o, d && (o = r), r = 0; r < o; r++)
              if (l[r] != f[r]) {
                d = l[r] < f[r];
                break;
              }
            a = 0;
          }
          for (
            d && ((t = l), (l = f), (f = t), (e.s = -e.s)), o = l.length, r = f.length - o;
            r > 0;
            --r
          )
            l[o++] = 0;
          for (r = f.length; r > a;) {
            if (l[--r] < f[r]) {
              for (i = r; i && l[--i] === 0;) l[i] = ge - 1;
              (--l[i], (l[r] += ge));
            }
            l[r] -= f[r];
          }
          for (; l[--o] === 0;) l.pop();
          for (; l[0] === 0; l.shift()) --n;
          return l[0] ? ((e.d = l), (e.e = an(l, n)), E ? y(e, s, c) : e) : new h(c === 3 ? -0 : 0);
        }),
      (m.modulo = m.mod =
        function (e) {
          var t,
            n = this,
            r = n.constructor;
          return (
            (e = new r(e)),
            !n.d || !e.s || (e.d && !e.d[0])
              ? new r(NaN)
              : !e.d || (n.d && !n.d[0])
                ? y(new r(n), r.precision, r.rounding)
                : ((E = !1),
                  r.modulo == 9
                    ? ((t = M(n, e.abs(), 0, 3, 1)), (t.s *= e.s))
                    : (t = M(n, e, 0, r.modulo, 1)),
                  (t = t.times(e)),
                  (E = !0),
                  n.minus(t))
          );
        }),
      (m.naturalExponential = m.exp =
        function () {
          return Mi(this);
        }),
      (m.naturalLogarithm = m.ln =
        function () {
          return He(this);
        }),
      (m.negated = m.neg =
        function () {
          var e = new this.constructor(this);
          return ((e.s = -e.s), y(e));
        }),
      (m.plus = m.add =
        function (e) {
          var t,
            n,
            r,
            i,
            a,
            o,
            s,
            c,
            l,
            u,
            d = this,
            f = d.constructor;
          if (((e = new f(e)), !d.d || !e.d))
            return (
              !d.s || !e.s ? (e = new f(NaN)) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)),
              e
            );
          if (d.s != e.s) return ((e.s = -e.s), d.minus(e));
          if (((l = d.d), (u = e.d), (s = f.precision), (c = f.rounding), !l[0] || !u[0]))
            return (u[0] || (e = new f(d)), E ? y(e, s, c) : e);
          if (((a = re(d.e / b)), (r = re(e.e / b)), (l = l.slice()), (i = a - r), i)) {
            for (
              i < 0 ? ((n = l), (i = -i), (o = u.length)) : ((n = u), (r = a), (o = l.length)),
                a = Math.ceil(s / b),
                o = a > o ? a + 1 : o + 1,
                i > o && ((i = o), (n.length = 1)),
                n.reverse();
              i--;
            )
              n.push(0);
            n.reverse();
          }
          for (
            o = l.length, i = u.length, o - i < 0 && ((i = o), (n = u), (u = l), (l = n)), t = 0;
            i;
          )
            ((t = ((l[--i] = l[i] + u[i] + t) / ge) | 0), (l[i] %= ge));
          for (t && (l.unshift(t), ++r), o = l.length; l[--o] == 0;) l.pop();
          return ((e.d = l), (e.e = an(l, r)), E ? y(e, s, c) : e);
        }),
      (m.precision = m.sd =
        function (e) {
          var t,
            n = this;
          if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Ke + e);
          return (n.d ? ((t = $s(n.d)), e && n.e + 1 > t && (t = n.e + 1)) : (t = NaN), t);
        }),
      (m.round = function () {
        var e = this,
          t = e.constructor;
        return y(new t(e), e.e + 1, t.rounding);
      }),
      (m.sine = m.sin =
        function () {
          var e,
            t,
            n = this,
            r = n.constructor;
          return n.isFinite()
            ? n.isZero()
              ? new r(n)
              : ((e = r.precision),
                (t = r.rounding),
                (r.precision = e + Math.max(n.e, n.sd()) + b),
                (r.rounding = 1),
                (n = Wc(r, Bs(r, n))),
                (r.precision = e),
                (r.rounding = t),
                y(Me > 2 ? n.neg() : n, e, t, !0))
            : new r(NaN);
        }),
      (m.squareRoot = m.sqrt =
        function () {
          var e,
            t,
            n,
            r,
            i,
            a,
            o = this,
            s = o.d,
            c = o.e,
            l = o.s,
            u = o.constructor;
          if (l !== 1 || !s || !s[0])
            return new u(!l || (l < 0 && (!s || s[0])) ? NaN : s ? o : 1 / 0);
          for (
            E = !1,
              l = Math.sqrt(+o),
              l == 0 || l == 1 / 0
                ? ((t = Y(s)),
                  (t.length + c) % 2 == 0 && (t += '0'),
                  (l = Math.sqrt(t)),
                  (c = re((c + 1) / 2) - (c < 0 || c % 2)),
                  l == 1 / 0
                    ? (t = '5e' + c)
                    : ((t = l.toExponential()), (t = t.slice(0, t.indexOf('e') + 1) + c)),
                  (r = new u(t)))
                : (r = new u(l.toString())),
              n = (c = u.precision) + 3;
            ;
          )
            if (
              ((a = r),
              (r = a.plus(M(o, a, n + 2, 1)).times(0.5)),
              Y(a.d).slice(0, n) === (t = Y(r.d)).slice(0, n))
            ) {
              if (((t = t.slice(n - 3, n + 1)), t == '9999' || (!i && t == '4999'))) {
                if (!i && (y(a, c + 1, 0), a.times(a).eq(o))) {
                  r = a;
                  break;
                }
                ((n += 4), (i = 1));
              } else {
                (!+t || (!+t.slice(1) && t.charAt(0) == '5')) &&
                  (y(r, c + 1, 1), (e = !r.times(r).eq(o)));
                break;
              }
            }
          return ((E = !0), y(r, c, u.rounding, e));
        }),
      (m.tangent = m.tan =
        function () {
          var e,
            t,
            n = this,
            r = n.constructor;
          return n.isFinite()
            ? n.isZero()
              ? new r(n)
              : ((e = r.precision),
                (t = r.rounding),
                (r.precision = e + 10),
                (r.rounding = 1),
                (n = n.sin()),
                (n.s = 1),
                (n = M(n, new r(1).minus(n.times(n)).sqrt(), e + 10, 0)),
                (r.precision = e),
                (r.rounding = t),
                y(Me == 2 || Me == 4 ? n.neg() : n, e, t, !0))
            : new r(NaN);
        }),
      (m.times = m.mul =
        function (e) {
          var t,
            n,
            r,
            i,
            a,
            o,
            s,
            c,
            l,
            u = this,
            d = u.constructor,
            f = u.d,
            p = (e = new d(e)).d;
          if (((e.s *= u.s), !f || !f[0] || !p || !p[0]))
            return new d(
              !e.s || (f && !f[0] && !p) || (p && !p[0] && !f) ? NaN : !f || !p ? e.s / 0 : e.s * 0,
            );
          for (
            n = re(u.e / b) + re(e.e / b),
              c = f.length,
              l = p.length,
              c < l && ((a = f), (f = p), (p = a), (o = c), (c = l), (l = o)),
              a = [],
              o = c + l,
              r = o;
            r--;
          )
            a.push(0);
          for (r = l; --r >= 0;) {
            for (t = 0, i = c + r; i > r;)
              ((s = a[i] + p[r] * f[i - r - 1] + t), (a[i--] = (s % ge) | 0), (t = (s / ge) | 0));
            a[i] = ((a[i] + t) % ge) | 0;
          }
          for (; !a[--o];) a.pop();
          return (
            t ? ++n : a.shift(),
            (e.d = a),
            (e.e = an(a, n)),
            E ? y(e, d.precision, d.rounding) : e
          );
        }),
      (m.toBinary = function (e, t) {
        return $i(this, 2, e, t);
      }),
      (m.toDecimalPlaces = m.toDP =
        function (e, t) {
          var n = this,
            r = n.constructor;
          return (
            (n = new r(n)),
            e === void 0
              ? n
              : (se(e, 0, Ye), t === void 0 ? (t = r.rounding) : se(t, 0, 8), y(n, e + n.e + 1, t))
          );
        }),
      (m.toExponential = function (e, t) {
        var n,
          r = this,
          i = r.constructor;
        return (
          e === void 0
            ? (n = ve(r, !0))
            : (se(e, 0, Ye),
              t === void 0 ? (t = i.rounding) : se(t, 0, 8),
              (r = y(new i(r), e + 1, t)),
              (n = ve(r, !0, e + 1))),
          r.isNeg() && !r.isZero() ? '-' + n : n
        );
      }),
      (m.toFixed = function (e, t) {
        var n,
          r,
          i = this,
          a = i.constructor;
        return (
          e === void 0
            ? (n = ve(i))
            : (se(e, 0, Ye),
              t === void 0 ? (t = a.rounding) : se(t, 0, 8),
              (r = y(new a(i), e + i.e + 1, t)),
              (n = ve(r, !1, e + r.e + 1))),
          i.isNeg() && !i.isZero() ? '-' + n : n
        );
      }),
      (m.toFraction = function (e) {
        var t,
          n,
          r,
          i,
          a,
          o,
          s,
          c,
          l,
          u,
          d,
          f,
          p = this,
          h = p.d,
          g = p.constructor;
        if (!h) return new g(p);
        if (
          ((l = n = new g(1)),
          (r = c = new g(0)),
          (t = new g(r)),
          (a = t.e = $s(h) - p.e - 1),
          (o = a % b),
          (t.d[0] = Q(10, o < 0 ? b + o : o)),
          e == null)
        )
          e = a > 0 ? t : l;
        else {
          if (((s = new g(e)), !s.isInt() || s.lt(l))) throw Error(Ke + s);
          e = s.gt(t) ? (a > 0 ? t : l) : s;
        }
        for (
          E = !1, s = new g(Y(h)), u = g.precision, g.precision = a = h.length * b * 2;
          (d = M(s, t, 0, 1, 1)), (i = n.plus(d.times(r))), i.cmp(e) != 1;
        )
          ((n = r),
            (r = i),
            (i = l),
            (l = c.plus(d.times(i))),
            (c = i),
            (i = t),
            (t = s.minus(d.times(i))),
            (s = i));
        return (
          (i = M(e.minus(n), r, 0, 1, 1)),
          (c = c.plus(i.times(l))),
          (n = n.plus(i.times(r))),
          (c.s = l.s = p.s),
          (f =
            M(l, r, a, 1)
              .minus(p)
              .abs()
              .cmp(M(c, n, a, 1).minus(p).abs()) < 1
              ? [l, r]
              : [c, n]),
          (g.precision = u),
          (E = !0),
          f
        );
      }),
      (m.toHexadecimal = m.toHex =
        function (e, t) {
          return $i(this, 16, e, t);
        }),
      (m.toNearest = function (e, t) {
        var n = this,
          r = n.constructor;
        if (((n = new r(n)), e == null)) {
          if (!n.d) return n;
          ((e = new r(1)), (t = r.rounding));
        } else {
          if (((e = new r(e)), t === void 0 ? (t = r.rounding) : se(t, 0, 8), !n.d))
            return e.s ? n : e;
          if (!e.d) return (e.s && (e.s = n.s), e);
        }
        return (
          e.d[0]
            ? ((E = !1), (n = M(n, e, 0, t, 1).times(e)), (E = !0), y(n))
            : ((e.s = n.s), (n = e)),
          n
        );
      }),
      (m.toNumber = function () {
        return +this;
      }),
      (m.toOctal = function (e, t) {
        return $i(this, 8, e, t);
      }),
      (m.toPower = m.pow =
        function (e) {
          var t,
            n,
            r,
            i,
            a,
            o,
            s = this,
            c = s.constructor,
            l = +(e = new c(e));
          if (!s.d || !e.d || !s.d[0] || !e.d[0]) return new c(Q(+s, l));
          if (((s = new c(s)), s.eq(1))) return s;
          if (((r = c.precision), (a = c.rounding), e.eq(1))) return y(s, r, a);
          if (((t = re(e.e / b)), t >= e.d.length - 1 && (n = l < 0 ? -l : l) <= Uc))
            return ((i = qs(c, s, n, r)), e.s < 0 ? new c(1).div(i) : y(i, r, a));
          if (((o = s.s), o < 0)) {
            if (t < e.d.length - 1) return new c(NaN);
            if ((e.d[t] & 1 || (o = 1), s.e == 0 && s.d[0] == 1 && s.d.length == 1))
              return ((s.s = o), s);
          }
          return (
            (n = Q(+s, l)),
            (t =
              n == 0 || !isFinite(n)
                ? re(l * (Math.log('0.' + Y(s.d)) / Math.LN10 + s.e + 1))
                : new c(n + '').e),
            t > c.maxE + 1 || t < c.minE - 1
              ? new c(t > 0 ? o / 0 : 0)
              : ((E = !1),
                (c.rounding = s.s = 1),
                (n = Math.min(12, (t + '').length)),
                (i = Mi(e.times(He(s, r + n)), r)),
                i.d &&
                  ((i = y(i, r + 5, 1)),
                  ir(i.d, r, a) &&
                    ((t = r + 10),
                    (i = y(Mi(e.times(He(s, t + n)), t), t + 5, 1)),
                    +Y(i.d).slice(r + 1, r + 15) + 1 == 0x5af3107a4000 && (i = y(i, r + 1, 0)))),
                (i.s = o),
                (E = !0),
                (c.rounding = a),
                y(i, r, a))
          );
        }),
      (m.toPrecision = function (e, t) {
        var n,
          r = this,
          i = r.constructor;
        return (
          e === void 0
            ? (n = ve(r, r.e <= i.toExpNeg || r.e >= i.toExpPos))
            : (se(e, 1, Ye),
              t === void 0 ? (t = i.rounding) : se(t, 0, 8),
              (r = y(new i(r), e, t)),
              (n = ve(r, e <= r.e || r.e <= i.toExpNeg, e))),
          r.isNeg() && !r.isZero() ? '-' + n : n
        );
      }),
      (m.toSignificantDigits = m.toSD =
        function (e, t) {
          var n = this,
            r = n.constructor;
          return (
            e === void 0
              ? ((e = r.precision), (t = r.rounding))
              : (se(e, 1, Ye), t === void 0 ? (t = r.rounding) : se(t, 0, 8)),
            y(new r(n), e, t)
          );
        }),
      (m.toString = function () {
        var e = this,
          t = e.constructor,
          n = ve(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
        return e.isNeg() && !e.isZero() ? '-' + n : n;
      }),
      (m.truncated = m.trunc =
        function () {
          return y(new this.constructor(this), this.e + 1, 1);
        }),
      (m.valueOf = m.toJSON =
        function () {
          var e = this,
            t = e.constructor,
            n = ve(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
          return e.isNeg() ? '-' + n : n;
        }));
    function Y(e) {
      var t,
        n,
        r,
        i = e.length - 1,
        a = '',
        o = e[0];
      if (i > 0) {
        for (a += o, t = 1; t < i; t++)
          ((r = e[t] + ''), (n = b - r.length), n && (a += We(n)), (a += r));
        ((o = e[t]), (r = o + ''), (n = b - r.length), n && (a += We(n)));
      } else if (o === 0) return '0';
      for (; o % 10 == 0;) o /= 10;
      return a + o;
    }
    function se(e, t, n) {
      if (e !== ~~e || e < t || e > n) throw Error(Ke + e);
    }
    function ir(e, t, n, r) {
      var i, a, o, s;
      for (a = e[0]; a >= 10; a /= 10) --t;
      return (
        --t < 0 ? ((t += b), (i = 0)) : ((i = Math.ceil((t + 1) / b)), (t %= b)),
        (a = Q(10, b - t)),
        (s = (e[i] % a) | 0),
        r == null
          ? t < 3
            ? (t == 0 ? (s = (s / 100) | 0) : t == 1 && (s = (s / 10) | 0),
              (o = (n < 4 && s == 99999) || (n > 3 && s == 49999) || s == 5e4 || s == 0))
            : (o =
                (((n < 4 && s + 1 == a) || (n > 3 && s + 1 == a / 2)) &&
                  ((e[i + 1] / a / 100) | 0) == Q(10, t - 2) - 1) ||
                ((s == a / 2 || s == 0) && !((e[i + 1] / a / 100) | 0)))
          : t < 4
            ? (t == 0
                ? (s = (s / 1e3) | 0)
                : t == 1
                  ? (s = (s / 100) | 0)
                  : t == 2 && (s = (s / 10) | 0),
              (o = ((r || n < 4) && s == 9999) || (!r && n > 3 && s == 4999)))
            : (o =
                (((r || n < 4) && s + 1 == a) || (!r && n > 3 && s + 1 == a / 2)) &&
                ((e[i + 1] / a / 1e3) | 0) == Q(10, t - 3) - 1),
        o
      );
    }
    function en(e, t, n) {
      for (var r, i = [0], a, o = 0, s = e.length; o < s;) {
        for (a = i.length; a--;) i[a] *= t;
        for (i[0] += Ni.indexOf(e.charAt(o++)), r = 0; r < i.length; r++)
          i[r] > n - 1 &&
            (i[r + 1] === void 0 && (i[r + 1] = 0), (i[r + 1] += (i[r] / n) | 0), (i[r] %= n));
      }
      return i.reverse();
    }
    function Qc(e, t) {
      var n, r, i;
      if (t.isZero()) return t;
      ((r = t.d.length),
        r < 32
          ? ((n = Math.ceil(r / 3)), (i = (1 / ln(4, n)).toString()))
          : ((n = 16), (i = '2.3283064365386962890625e-10')),
        (e.precision += n),
        (t = Et(e, 1, t.times(i), new e(1))));
      for (var a = n; a--;) {
        var o = t.times(t);
        t = o.times(o).minus(o).times(8).plus(1);
      }
      return ((e.precision -= n), t);
    }
    var M = (function () {
      function e(e, t, n) {
        var r,
          i = 0,
          a = e.length;
        for (e = e.slice(); a--;) ((r = e[a] * t + i), (e[a] = (r % n) | 0), (i = (r / n) | 0));
        return (i && e.unshift(i), e);
      }
      function t(e, t, n, r) {
        var i, a;
        if (n != r) a = n > r ? 1 : -1;
        else
          for (i = a = 0; i < n; i++)
            if (e[i] != t[i]) {
              a = e[i] > t[i] ? 1 : -1;
              break;
            }
        return a;
      }
      function n(e, t, n, r) {
        for (var i = 0; n--;) ((e[n] -= i), (i = +(e[n] < t[n])), (e[n] = i * r + e[n] - t[n]));
        for (; !e[0] && e.length > 1;) e.shift();
      }
      return function (r, i, a, o, s, c) {
        var l,
          u,
          d,
          f,
          p,
          h,
          g,
          v,
          C,
          D,
          O,
          k,
          A,
          P,
          L,
          R,
          z,
          U,
          G,
          oe,
          ue = r.constructor,
          fe = r.s == i.s ? 1 : -1,
          J = r.d,
          Z = i.d;
        if (!J || !J[0] || !Z || !Z[0])
          return new ue(
            !r.s || !i.s || (J ? Z && J[0] == Z[0] : !Z)
              ? NaN
              : (J && J[0] == 0) || !Z
                ? fe * 0
                : fe / 0,
          );
        for (
          c ? ((p = 1), (u = r.e - i.e)) : ((c = ge), (p = b), (u = re(r.e / p) - re(i.e / p))),
            G = Z.length,
            z = J.length,
            C = new ue(fe),
            D = C.d = [],
            d = 0;
          Z[d] == (J[d] || 0);
          d++
        );
        if (
          (Z[d] > (J[d] || 0) && u--,
          a == null
            ? ((P = a = ue.precision), (o = ue.rounding))
            : (P = s ? a + (r.e - i.e) + 1 : a),
          P < 0)
        )
          (D.push(1), (h = !0));
        else {
          if (((P = (P / p + 2) | 0), (d = 0), G == 1)) {
            for (f = 0, Z = Z[0], P++; (d < z || f) && P--; d++)
              ((L = f * c + (J[d] || 0)), (D[d] = (L / Z) | 0), (f = (L % Z) | 0));
            h = f || d < z;
          } else {
            for (
              f = (c / (Z[0] + 1)) | 0,
                f > 1 && ((Z = e(Z, f, c)), (J = e(J, f, c)), (G = Z.length), (z = J.length)),
                R = G,
                O = J.slice(0, G),
                k = O.length;
              k < G;
            )
              O[k++] = 0;
            ((oe = Z.slice()), oe.unshift(0), (U = Z[0]), Z[1] >= c / 2 && ++U);
            do
              ((f = 0),
                (l = t(Z, O, G, k)),
                l < 0
                  ? ((A = O[0]),
                    G != k && (A = A * c + (O[1] || 0)),
                    (f = (A / U) | 0),
                    f > 1
                      ? (f >= c && (f = c - 1),
                        (g = e(Z, f, c)),
                        (v = g.length),
                        (k = O.length),
                        (l = t(g, O, v, k)),
                        l == 1 && (f--, n(g, G < v ? oe : Z, v, c)))
                      : (f == 0 && (l = f = 1), (g = Z.slice())),
                    (v = g.length),
                    v < k && g.unshift(0),
                    n(O, g, k, c),
                    l == -1 &&
                      ((k = O.length),
                      (l = t(Z, O, G, k)),
                      l < 1 && (f++, n(O, G < k ? oe : Z, k, c))),
                    (k = O.length))
                  : l === 0 && (f++, (O = [0])),
                (D[d++] = f),
                l && O[0] ? (O[k++] = J[R] || 0) : ((O = [J[R]]), (k = 1)));
            while ((R++ < z || O[0] !== void 0) && P--);
            h = O[0] !== void 0;
          }
          D[0] || D.shift();
        }
        if (p == 1) ((C.e = u), (Ds = h));
        else {
          for (d = 1, f = D[0]; f >= 10; f /= 10) d++;
          ((C.e = d + u * p - 1), y(C, s ? a + C.e + 1 : a, o, h));
        }
        return C;
      };
    })();
    function y(e, t, n, r) {
      var i,
        a,
        o,
        s,
        c,
        l,
        u,
        d,
        f,
        p = e.constructor;
      e: if (t != null) {
        if (((d = e.d), !d)) return e;
        for (i = 1, s = d[0]; s >= 10; s /= 10) i++;
        if (((a = t - i), a < 0))
          ((a += b), (o = t), (u = d[(f = 0)]), (c = ((u / Q(10, i - o - 1)) % 10) | 0));
        else if (((f = Math.ceil((a + 1) / b)), (s = d.length), f >= s)) {
          if (r) {
            for (; s++ <= f;) d.push(0);
            ((u = c = 0), (i = 1), (a %= b), (o = a - b + 1));
          } else break e;
        } else {
          for (u = s = d[f], i = 1; s >= 10; s /= 10) i++;
          ((a %= b), (o = a - b + i), (c = o < 0 ? 0 : ((u / Q(10, i - o - 1)) % 10) | 0));
        }
        if (
          ((r = r || t < 0 || d[f + 1] !== void 0 || (o < 0 ? u : u % Q(10, i - o - 1))),
          (l =
            n < 4
              ? (c || r) && (n == 0 || n == (e.s < 0 ? 3 : 2))
              : c > 5 ||
                (c == 5 &&
                  (n == 4 ||
                    r ||
                    (n == 6 && ((a > 0 ? (o > 0 ? u / Q(10, i - o) : 0) : d[f - 1]) % 10) & 1) ||
                    n == (e.s < 0 ? 8 : 7)))),
          t < 1 || !d[0])
        )
          return (
            (d.length = 0),
            l
              ? ((t -= e.e + 1), (d[0] = Q(10, (b - (t % b)) % b)), (e.e = -t || 0))
              : (d[0] = e.e = 0),
            e
          );
        if (
          (a == 0
            ? ((d.length = f), (s = 1), f--)
            : ((d.length = f + 1),
              (s = Q(10, b - a)),
              (d[f] = o > 0 ? (((u / Q(10, i - o)) % Q(10, o)) | 0) * s : 0)),
          l)
        )
          for (;;)
            if (f == 0) {
              for (a = 1, o = d[0]; o >= 10; o /= 10) a++;
              for (o = d[0] += s, s = 1; o >= 10; o /= 10) s++;
              a != s && (e.e++, d[0] == ge && (d[0] = 1));
              break;
            } else {
              if (((d[f] += s), d[f] != ge)) break;
              ((d[f--] = 0), (s = 1));
            }
        for (a = d.length; d[--a] === 0;) d.pop();
      }
      return (
        E &&
          (e.e > p.maxE ? ((e.d = null), (e.e = NaN)) : e.e < p.minE && ((e.e = 0), (e.d = [0]))),
        e
      );
    }
    function ve(e, t, n) {
      if (!e.isFinite()) return js(e);
      var r,
        i = e.e,
        a = Y(e.d),
        o = a.length;
      return (
        t
          ? (n && (r = n - o) > 0
              ? (a = a.charAt(0) + '.' + a.slice(1) + We(r))
              : o > 1 && (a = a.charAt(0) + '.' + a.slice(1)),
            (a = a + (e.e < 0 ? 'e' : 'e+') + e.e))
          : i < 0
            ? ((a = '0.' + We(-i - 1) + a), n && (r = n - o) > 0 && (a += We(r)))
            : i >= o
              ? ((a += We(i + 1 - o)), n && (r = n - i - 1) > 0 && (a = a + '.' + We(r)))
              : ((r = i + 1) < o && (a = a.slice(0, r) + '.' + a.slice(r)),
                n && (r = n - o) > 0 && (i + 1 === o && (a += '.'), (a += We(r)))),
        a
      );
    }
    function an(e, t) {
      var n = e[0];
      for (t *= b; n >= 10; n /= 10) t++;
      return t;
    }
    function on(e, t, n) {
      if (t > Gc) throw ((E = !0), n && (e.precision = n), Error(Ns));
      return y(new e(rn), t, 1, !0);
    }
    function Pe(e, t, n) {
      if (t > Fi) throw Error(Ns);
      return y(new e(nn), t, n, !0);
    }
    function $s(e) {
      var t = e.length - 1,
        n = t * b + 1;
      if (((t = e[t]), t)) {
        for (; t % 10 == 0; t /= 10) n--;
        for (t = e[0]; t >= 10; t /= 10) n++;
      }
      return n;
    }
    function We(e) {
      for (var t = ''; e--;) t += '0';
      return t;
    }
    function qs(e, t, n, r) {
      var i,
        a = new e(1),
        o = Math.ceil(r / b + 4);
      for (E = !1; ;) {
        if ((n % 2 && ((a = a.times(t)), ks(a.d, o) && (i = !0)), (n = re(n / 2)), n === 0)) {
          ((n = a.d.length - 1), i && a.d[n] === 0 && ++a.d[n]);
          break;
        }
        ((t = t.times(t)), ks(t.d, o));
      }
      return ((E = !0), a);
    }
    function Os(e) {
      return e.d[e.d.length - 1] & 1;
    }
    function Vs(e, t, n) {
      for (var r, i, a = new e(t[0]), o = 0; ++o < t.length;) {
        if (((i = new e(t[o])), !i.s)) {
          a = i;
          break;
        }
        ((r = a.cmp(i)), (r === n || (r === 0 && a.s === n)) && (a = i));
      }
      return a;
    }
    function Mi(e, t) {
      var n,
        r,
        i,
        a,
        o,
        s,
        c,
        l = 0,
        u = 0,
        d = 0,
        f = e.constructor,
        p = f.rounding,
        h = f.precision;
      if (!e.d || !e.d[0] || e.e > 17)
        return new f(e.d ? (e.d[0] ? (e.s < 0 ? 0 : 1 / 0) : 1) : e.s ? (e.s < 0 ? 0 : e) : NaN);
      for (t == null ? ((E = !1), (c = h)) : (c = t), s = new f(0.03125); e.e > -2;)
        ((e = e.times(s)), (d += 5));
      for (
        r = ((Math.log(Q(2, d)) / Math.LN10) * 2 + 5) | 0,
          c += r,
          n = a = o = new f(1),
          f.precision = c;
        ;
      ) {
        if (
          ((a = y(a.times(e), c, 1)),
          (n = n.times(++u)),
          (s = o.plus(M(a, n, c, 1))),
          Y(s.d).slice(0, c) === Y(o.d).slice(0, c))
        ) {
          for (i = d; i--;) o = y(o.times(o), c, 1);
          if (t == null) {
            if (l < 3 && ir(o.d, c - r, p, l))
              ((f.precision = c += 10), (n = a = s = new f(1)), (u = 0), l++);
            else return y(o, (f.precision = h), p, (E = !0));
          } else return ((f.precision = h), o);
        }
        o = s;
      }
    }
    function He(e, t) {
      var n,
        r,
        i,
        a,
        o,
        s,
        c,
        l,
        u,
        d,
        f,
        p = 1,
        h = 10,
        g = e,
        v = g.d,
        C = g.constructor,
        D = C.rounding,
        O = C.precision;
      if (g.s < 0 || !v || !v[0] || (!g.e && v[0] == 1 && v.length == 1))
        return new C(v && !v[0] ? -1 / 0 : g.s == 1 ? (v ? 0 : g) : NaN);
      if (
        (t == null ? ((E = !1), (u = O)) : (u = t),
        (C.precision = u += h),
        (n = Y(v)),
        (r = n.charAt(0)),
        Math.abs((a = g.e)) < 0x5543df729c000)
      ) {
        for (; (r < 7 && r != 1) || (r == 1 && n.charAt(1) > 3);)
          ((g = g.times(e)), (n = Y(g.d)), (r = n.charAt(0)), p++);
        ((a = g.e), r > 1 ? ((g = new C('0.' + n)), a++) : (g = new C(r + '.' + n.slice(1))));
      } else
        return (
          (l = on(C, u + 2, O).times(a + '')),
          (g = He(new C(r + '.' + n.slice(1)), u - h).plus(l)),
          (C.precision = O),
          t == null ? y(g, O, D, (E = !0)) : g
        );
      for (d = g, c = o = g = M(g.minus(1), g.plus(1), u, 1), f = y(g.times(g), u, 1), i = 3; ;) {
        if (
          ((o = y(o.times(f), u, 1)),
          (l = c.plus(M(o, new C(i), u, 1))),
          Y(l.d).slice(0, u) === Y(c.d).slice(0, u))
        ) {
          if (
            ((c = c.times(2)),
            a !== 0 && (c = c.plus(on(C, u + 2, O).times(a + ''))),
            (c = M(c, new C(p), u, 1)),
            t == null)
          ) {
            if (ir(c.d, u - h, D, s))
              ((C.precision = u += h),
                (l = o = g = M(d.minus(1), d.plus(1), u, 1)),
                (f = y(g.times(g), u, 1)),
                (i = s = 1));
            else return y(c, (C.precision = O), D, (E = !0));
          } else return ((C.precision = O), c);
        }
        ((c = l), (i += 2));
      }
    }
    function js(e) {
      return String((e.s * e.s) / 0);
    }
    function tn(e, t) {
      var n, r, i;
      for (
        (n = t.indexOf('.')) > -1 && (t = t.replace('.', '')),
          (r = t.search(/e/i)) > 0
            ? (n < 0 && (n = r), (n += +t.slice(r + 1)), (t = t.substring(0, r)))
            : n < 0 && (n = t.length),
          r = 0;
        t.charCodeAt(r) === 48;
        r++
      );
      for (i = t.length; t.charCodeAt(i - 1) === 48; --i);
      if (((t = t.slice(r, i)), t)) {
        if (
          ((i -= r), (e.e = n = n - r - 1), (e.d = []), (r = (n + 1) % b), n < 0 && (r += b), r < i)
        ) {
          for (r && e.d.push(+t.slice(0, r)), i -= b; r < i;) e.d.push(+t.slice(r, (r += b)));
          ((t = t.slice(r)), (r = b - t.length));
        } else r -= i;
        for (; r--;) t += '0';
        (e.d.push(+t),
          E &&
            (e.e > e.constructor.maxE
              ? ((e.d = null), (e.e = NaN))
              : e.e < e.constructor.minE && ((e.e = 0), (e.d = [0]))));
      } else ((e.e = 0), (e.d = [0]));
      return e;
    }
    function Jc(e, t) {
      var n, r, i, a, o, s, c, l, u;
      if (t.indexOf('_') > -1) {
        if (((t = t.replace(/(\d)_(?=\d)/g, '$1')), Ms.test(t))) return tn(e, t);
      } else if (t === 'Infinity' || t === 'NaN')
        return (+t || (e.s = NaN), (e.e = NaN), (e.d = null), e);
      if (jc.test(t)) ((n = 16), (t = t.toLowerCase()));
      else if (Vc.test(t)) n = 2;
      else if (Bc.test(t)) n = 8;
      else throw Error(Ke + t);
      for (
        a = t.search(/p/i),
          a > 0 ? ((c = +t.slice(a + 1)), (t = t.substring(2, a))) : (t = t.slice(2)),
          a = t.indexOf('.'),
          o = a >= 0,
          r = e.constructor,
          o &&
            ((t = t.replace('.', '')),
            (s = t.length),
            (a = s - a),
            (i = qs(r, new r(n), a, a * 2))),
          l = en(t, n, ge),
          u = l.length - 1,
          a = u;
        l[a] === 0;
        --a
      )
        l.pop();
      return a < 0
        ? new r(e.s * 0)
        : ((e.e = an(l, u)),
          (e.d = l),
          (E = !1),
          o && (e = M(e, i, s * 4)),
          c && (e = e.times(Math.abs(c) < 54 ? Q(2, c) : it.pow(2, c))),
          (E = !0),
          e);
    }
    function Wc(e, t) {
      var n,
        r = t.d.length;
      if (r < 3) return t.isZero() ? t : Et(e, 2, t, t);
      ((n = 1.4 * Math.sqrt(r)),
        (n = n > 16 ? 16 : n | 0),
        (t = t.times(1 / ln(5, n))),
        (t = Et(e, 2, t, t)));
      for (var i, a = new e(5), o = new e(16), s = new e(20); n--;)
        ((i = t.times(t)), (t = t.times(a.plus(i.times(o.times(i).minus(s))))));
      return t;
    }
    function Et(e, t, n, r, i) {
      var a,
        o,
        s,
        c,
        l = 1,
        u = e.precision,
        d = Math.ceil(u / b);
      for (E = !1, c = n.times(n), s = new e(r); ;) {
        if (
          ((o = M(s.times(c), new e(t++ * t++), u, 1)),
          (s = i ? r.plus(o) : r.minus(o)),
          (r = M(o.times(c), new e(t++ * t++), u, 1)),
          (o = s.plus(r)),
          o.d[d] !== void 0)
        ) {
          for (a = d; o.d[a] === s.d[a] && a--;);
          if (a == -1) break;
        }
        ((a = s), (s = r), (r = o), (o = a), l++);
      }
      return ((E = !0), (o.d.length = d + 1), o);
    }
    function ln(e, t) {
      for (var n = e; --t;) n *= e;
      return n;
    }
    function Bs(e, t) {
      var n,
        r = t.s < 0,
        i = Pe(e, e.precision, 1),
        a = i.times(0.5);
      if (((t = t.abs()), t.lte(a))) return ((Me = r ? 4 : 1), t);
      if (((n = t.divToInt(i)), n.isZero())) Me = r ? 3 : 2;
      else {
        if (((t = t.minus(n.times(i))), t.lte(a)))
          return ((Me = Os(n) ? (r ? 2 : 3) : r ? 4 : 1), t);
        Me = Os(n) ? (r ? 1 : 4) : r ? 3 : 2;
      }
      return t.minus(i).abs();
    }
    function $i(e, t, n, r) {
      var i,
        a,
        o,
        s,
        c,
        l,
        u,
        d,
        f,
        p = e.constructor,
        h = n !== void 0;
      if (
        (h
          ? (se(n, 1, Ye), r === void 0 ? (r = p.rounding) : se(r, 0, 8))
          : ((n = p.precision), (r = p.rounding)),
        !e.isFinite())
      )
        u = js(e);
      else {
        for (
          u = ve(e),
            o = u.indexOf('.'),
            h ? ((i = 2), t == 16 ? (n = n * 4 - 3) : t == 8 && (n = n * 3 - 2)) : (i = t),
            o >= 0 &&
              ((u = u.replace('.', '')),
              (f = new p(1)),
              (f.e = u.length - o),
              (f.d = en(ve(f), 10, i)),
              (f.e = f.d.length)),
            d = en(u, 10, i),
            a = c = d.length;
          d[--c] == 0;
        )
          d.pop();
        if (!d[0]) u = h ? '0p+0' : '0';
        else {
          if (
            (o < 0
              ? a--
              : ((e = new p(e)),
                (e.d = d),
                (e.e = a),
                (e = M(e, f, n, r, 0, i)),
                (d = e.d),
                (a = e.e),
                (l = Ds)),
            (o = d[n]),
            (s = i / 2),
            (l ||= d[n + 1] !== void 0),
            (l =
              r < 4
                ? (o !== void 0 || l) && (r === 0 || r === (e.s < 0 ? 3 : 2))
                : o > s ||
                  (o === s &&
                    (r === 4 || l || (r === 6 && d[n - 1] & 1) || r === (e.s < 0 ? 8 : 7)))),
            (d.length = n),
            l)
          )
            for (; ++d[--n] > i - 1;) ((d[n] = 0), n || (++a, d.unshift(1)));
          for (c = d.length; !d[c - 1]; --c);
          for (o = 0, u = ''; o < c; o++) u += Ni.charAt(d[o]);
          if (h) {
            if (c > 1) {
              if (t == 16 || t == 8) {
                for (o = t == 16 ? 4 : 3, --c; c % o; c++) u += '0';
                for (d = en(u, i, t), c = d.length; !d[c - 1]; --c);
                for (o = 1, u = '1.'; o < c; o++) u += Ni.charAt(d[o]);
              } else u = u.charAt(0) + '.' + u.slice(1);
            }
            u = u + (a < 0 ? 'p' : 'p+') + a;
          } else if (a < 0) {
            for (; ++a;) u = '0' + u;
            u = '0.' + u;
          } else if (++a > c) for (a -= c; a--;) u += '0';
          else a < c && (u = u.slice(0, a) + '.' + u.slice(a));
        }
        u = (t == 16 ? '0x' : t == 2 ? '0b' : t == 8 ? '0o' : '') + u;
      }
      return e.s < 0 ? '-' + u : u;
    }
    function ks(e, t) {
      if (e.length > t) return ((e.length = t), !0);
    }
    function Hc(e) {
      return new this(e).abs();
    }
    function Kc(e) {
      return new this(e).acos();
    }
    function Yc(e) {
      return new this(e).acosh();
    }
    function zc(e, t) {
      return new this(e).plus(t);
    }
    function Zc(e) {
      return new this(e).asin();
    }
    function Xc(e) {
      return new this(e).asinh();
    }
    function ep(e) {
      return new this(e).atan();
    }
    function tp(e) {
      return new this(e).atanh();
    }
    function rp(e, t) {
      ((e = new this(e)), (t = new this(t)));
      var n,
        r = this.precision,
        i = this.rounding,
        a = r + 4;
      return (
        !e.s || !t.s
          ? (n = new this(NaN))
          : !e.d && !t.d
            ? ((n = Pe(this, a, 1).times(t.s > 0 ? 0.25 : 0.75)), (n.s = e.s))
            : !t.d || e.isZero()
              ? ((n = t.s < 0 ? Pe(this, r, i) : new this(0)), (n.s = e.s))
              : !e.d || t.isZero()
                ? ((n = Pe(this, a, 1).times(0.5)), (n.s = e.s))
                : t.s < 0
                  ? ((this.precision = a),
                    (this.rounding = 1),
                    (n = this.atan(M(e, t, a, 1))),
                    (t = Pe(this, a, 1)),
                    (this.precision = r),
                    (this.rounding = i),
                    (n = e.s < 0 ? n.minus(t) : n.plus(t)))
                  : (n = this.atan(M(e, t, a, 1))),
        n
      );
    }
    function np(e) {
      return new this(e).cbrt();
    }
    function ip(e) {
      return y((e = new this(e)), e.e + 1, 2);
    }
    function op(e, t, n) {
      return new this(e).clamp(t, n);
    }
    function sp(e) {
      if (!e || typeof e != 'object') throw Error(sn + 'Object expected');
      var t,
        n,
        r,
        i = e.defaults === !0,
        a = [
          'precision',
          1,
          Ye,
          'rounding',
          0,
          8,
          'toExpNeg',
          -bt,
          0,
          'toExpPos',
          0,
          bt,
          'maxE',
          0,
          bt,
          'minE',
          -bt,
          0,
          'modulo',
          0,
          9,
        ];
      for (t = 0; t < a.length; t += 3)
        if (((n = a[t]), i && (this[n] = Li[n]), (r = e[n]) !== void 0)) {
          if (re(r) === r && r >= a[t + 1] && r <= a[t + 2]) this[n] = r;
          else throw Error(Ke + n + ': ' + r);
        }
      if (((n = 'crypto'), i && (this[n] = Li[n]), (r = e[n]) !== void 0)) {
        if (r === !0 || r === !1 || r === 0 || r === 1) {
          if (r) {
            if (typeof crypto < 'u' && crypto && (crypto.getRandomValues || crypto.randomBytes))
              this[n] = !0;
            else throw Error(Ls);
          } else this[n] = !1;
        } else throw Error(Ke + n + ': ' + r);
      }
      return this;
    }
    function ap(e) {
      return new this(e).cos();
    }
    function lp(e) {
      return new this(e).cosh();
    }
    function Us(e) {
      var t, n, r;
      function i(e) {
        var t,
          n,
          r,
          a = this;
        if (!(a instanceof i)) return new i(e);
        if (((a.constructor = i), _s(e))) {
          ((a.s = e.s),
            E
              ? !e.d || e.e > i.maxE
                ? ((a.e = NaN), (a.d = null))
                : e.e < i.minE
                  ? ((a.e = 0), (a.d = [0]))
                  : ((a.e = e.e), (a.d = e.d.slice()))
              : ((a.e = e.e), (a.d = e.d ? e.d.slice() : e.d)));
          return;
        }
        if (((r = typeof e), r === 'number')) {
          if (e === 0) {
            ((a.s = 1 / e < 0 ? -1 : 1), (a.e = 0), (a.d = [0]));
            return;
          }
          if ((e < 0 ? ((e = -e), (a.s = -1)) : (a.s = 1), e === ~~e && e < 1e7)) {
            for (t = 0, n = e; n >= 10; n /= 10) t++;
            E
              ? t > i.maxE
                ? ((a.e = NaN), (a.d = null))
                : t < i.minE
                  ? ((a.e = 0), (a.d = [0]))
                  : ((a.e = t), (a.d = [e]))
              : ((a.e = t), (a.d = [e]));
            return;
          }
          if (e * 0 != 0) {
            (e || (a.s = NaN), (a.e = NaN), (a.d = null));
            return;
          }
          return tn(a, e.toString());
        }
        if (r === 'string')
          return (
            (n = e.charCodeAt(0)) === 45
              ? ((e = e.slice(1)), (a.s = -1))
              : (n === 43 && (e = e.slice(1)), (a.s = 1)),
            Ms.test(e) ? tn(a, e) : Jc(a, e)
          );
        if (r === 'bigint')
          return (e < 0 ? ((e = -e), (a.s = -1)) : (a.s = 1), tn(a, e.toString()));
        throw Error(Ke + e);
      }
      if (
        ((i.prototype = m),
        (i.ROUND_UP = 0),
        (i.ROUND_DOWN = 1),
        (i.ROUND_CEIL = 2),
        (i.ROUND_FLOOR = 3),
        (i.ROUND_HALF_UP = 4),
        (i.ROUND_HALF_DOWN = 5),
        (i.ROUND_HALF_EVEN = 6),
        (i.ROUND_HALF_CEIL = 7),
        (i.ROUND_HALF_FLOOR = 8),
        (i.EUCLID = 9),
        (i.config = i.set = sp),
        (i.clone = Us),
        (i.isDecimal = _s),
        (i.abs = Hc),
        (i.acos = Kc),
        (i.acosh = Yc),
        (i.add = zc),
        (i.asin = Zc),
        (i.asinh = Xc),
        (i.atan = ep),
        (i.atanh = tp),
        (i.atan2 = rp),
        (i.cbrt = np),
        (i.ceil = ip),
        (i.clamp = op),
        (i.cos = ap),
        (i.cosh = lp),
        (i.div = up),
        (i.exp = cp),
        (i.floor = pp),
        (i.hypot = dp),
        (i.ln = mp),
        (i.log = fp),
        (i.log10 = hp),
        (i.log2 = gp),
        (i.max = yp),
        (i.min = bp),
        (i.mod = Ep),
        (i.mul = wp),
        (i.pow = xp),
        (i.random = Pp),
        (i.round = vp),
        (i.sign = Tp),
        (i.sin = Rp),
        (i.sinh = Cp),
        (i.sqrt = Sp),
        (i.sub = Ap),
        (i.sum = Ip),
        (i.tan = Op),
        (i.tanh = kp),
        (i.trunc = _p),
        e === void 0 && (e = {}),
        e && e.defaults !== !0)
      )
        for (
          r = ['precision', 'rounding', 'toExpNeg', 'toExpPos', 'maxE', 'minE', 'modulo', 'crypto'],
            t = 0;
          t < r.length;
        )
          e.hasOwnProperty((n = r[t++])) || (e[n] = this[n]);
      return (i.config(e), i);
    }
    function up(e, t) {
      return new this(e).div(t);
    }
    function cp(e) {
      return new this(e).exp();
    }
    function pp(e) {
      return y((e = new this(e)), e.e + 1, 3);
    }
    function dp() {
      var e,
        t,
        n = new this(0);
      for (E = !1, e = 0; e < arguments.length;)
        if (((t = new this(arguments[e++])), t.d)) n.d && (n = n.plus(t.times(t)));
        else {
          if (t.s) return ((E = !0), new this(1 / 0));
          n = t;
        }
      return ((E = !0), n.sqrt());
    }
    function _s(e) {
      return e instanceof it || (e && e.toStringTag === Fs) || !1;
    }
    function mp(e) {
      return new this(e).ln();
    }
    function fp(e, t) {
      return new this(e).log(t);
    }
    function gp(e) {
      return new this(e).log(2);
    }
    function hp(e) {
      return new this(e).log(10);
    }
    function yp() {
      return Vs(this, arguments, -1);
    }
    function bp() {
      return Vs(this, arguments, 1);
    }
    function Ep(e, t) {
      return new this(e).mod(t);
    }
    function wp(e, t) {
      return new this(e).mul(t);
    }
    function xp(e, t) {
      return new this(e).pow(t);
    }
    function Pp(e) {
      var t,
        n,
        r,
        i,
        a = 0,
        o = new this(1),
        s = [];
      if (
        (e === void 0 ? (e = this.precision) : se(e, 1, Ye), (r = Math.ceil(e / b)), this.crypto)
      ) {
        if (crypto.getRandomValues)
          for (t = crypto.getRandomValues(new Uint32Array(r)); a < r;)
            ((i = t[a]),
              i >= 429e7
                ? (t[a] = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0])
                : (s[a++] = i % 1e7));
        else if (crypto.randomBytes) {
          for (t = crypto.randomBytes((r *= 4)); a < r;)
            ((i = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24)),
              i >= 214e7 ? crypto.randomBytes(4).copy(t, a) : (s.push(i % 1e7), (a += 4)));
          a = r / 4;
        } else throw Error(Ls);
      } else for (; a < r;) s[a++] = (Math.random() * 1e7) | 0;
      for (
        r = s[--a], e %= b, r && e && ((i = Q(10, b - e)), (s[a] = ((r / i) | 0) * i));
        s[a] === 0;
        a--
      )
        s.pop();
      if (a < 0) ((n = 0), (s = [0]));
      else {
        for (n = -1; s[0] === 0; n -= b) s.shift();
        for (r = 1, i = s[0]; i >= 10; i /= 10) r++;
        r < b && (n -= b - r);
      }
      return ((o.e = n), (o.d = s), o);
    }
    function vp(e) {
      return y((e = new this(e)), e.e + 1, this.rounding);
    }
    function Tp(e) {
      return ((e = new this(e)), e.d ? (e.d[0] ? e.s : 0 * e.s) : e.s || NaN);
    }
    function Rp(e) {
      return new this(e).sin();
    }
    function Cp(e) {
      return new this(e).sinh();
    }
    function Sp(e) {
      return new this(e).sqrt();
    }
    function Ap(e, t) {
      return new this(e).sub(t);
    }
    function Ip() {
      var e = 0,
        t = arguments,
        n = new this(t[e]);
      for (E = !1; n.s && ++e < t.length;) n = n.plus(t[e]);
      return ((E = !0), y(n, this.precision, this.rounding));
    }
    function Op(e) {
      return new this(e).tan();
    }
    function kp(e) {
      return new this(e).tanh();
    }
    function _p(e) {
      return y((e = new this(e)), e.e + 1, 1);
    }
    ((m[Symbol.for('nodejs.util.inspect.custom')] = m.toString),
      (m[Symbol.toStringTag] = 'Decimal'));
    var it = (m.constructor = Us(Li));
    ((rn = new it(rn)), (nn = new it(nn)));
    var Te = it;
    function wt(e) {
      return e === null
        ? e
        : Array.isArray(e)
          ? e.map(wt)
          : typeof e == 'object'
            ? Dp(e)
              ? Np(e)
              : yt(e, wt)
            : e;
    }
    function Dp(e) {
      return typeof e == 'object' && !!e && typeof e.$type == 'string';
    }
    function Np({ $type: e, value: t }) {
      switch (e) {
        case 'BigInt':
          return BigInt(t);
        case 'Bytes': {
          let { buffer: e, byteOffset: n, byteLength: r } = Buffer.from(t, 'base64');
          return new Uint8Array(e, n, r);
        }
        case 'DateTime':
          return new Date(t);
        case 'Decimal':
          return new Te(t);
        case 'Json':
          return JSON.parse(t);
        default:
          Fe(t, 'Unknown tagged value');
      }
    }
    function xt(e) {
      return e.substring(0, 1).toLowerCase() + e.substring(1);
    }
    function Pt(e) {
      return e instanceof Date || Object.prototype.toString.call(e) === '[object Date]';
    }
    function un(e) {
      return e.toString() !== 'Invalid Date';
    }
    function vt(e) {
      return it.isDecimal(e)
        ? !0
        : typeof e == 'object' &&
            !!e &&
            typeof e.s == 'number' &&
            typeof e.e == 'number' &&
            typeof e.toFixed == 'function' &&
            Array.isArray(e.d);
    }
    var Ks = _(Ci()),
      Hs = _(__require('fs')),
      Gs = {
        keyword: De,
        entity: De,
        value: (e) => K(rt(e)),
        punctuation: rt,
        directive: De,
        function: De,
        variable: (e) => K(rt(e)),
        string: (e) => K(Ve(e)),
        boolean: _e,
        number: De,
        comment: Jt,
      },
      Lp = (e) => e,
      cn = {},
      Fp = 0,
      x = {
        manual: cn.Prism && cn.Prism.manual,
        disableWorkerMessageHandler: cn.Prism && cn.Prism.disableWorkerMessageHandler,
        util: {
          encode: function (e) {
            if (e instanceof he) {
              let t = e;
              return new he(t.type, x.util.encode(t.content), t.alias);
            }
            return Array.isArray(e)
              ? e.map(x.util.encode)
              : e
                  .replace(/&/g, '&amp;')
                  .replace(/</g, '&lt;')
                  .replace(/\u00a0/g, ' ');
          },
          type: function (e) {
            return Object.prototype.toString.call(e).slice(8, -1);
          },
          objId: function (e) {
            return (e.__id || Object.defineProperty(e, '__id', { value: ++Fp }), e.__id);
          },
          clone: function e(t, n) {
            let r,
              i,
              a = x.util.type(t);
            switch (((n ||= {}), a)) {
              case 'Object':
                if (((i = x.util.objId(t)), n[i])) return n[i];
                ((r = {}), (n[i] = r));
                for (let i in t) t.hasOwnProperty(i) && (r[i] = e(t[i], n));
                return r;
              case 'Array':
                return (
                  (i = x.util.objId(t)),
                  n[i]
                    ? n[i]
                    : ((r = []),
                      (n[i] = r),
                      t.forEach(function (t, i) {
                        r[i] = e(t, n);
                      }),
                      r)
                );
              default:
                return t;
            }
          },
        },
        languages: {
          extend: function (e, t) {
            let n = x.util.clone(x.languages[e]);
            for (let e in t) n[e] = t[e];
            return n;
          },
          insertBefore: function (e, t, n, r) {
            r ||= x.languages;
            let i = r[e],
              a = {};
            for (let e in i)
              if (i.hasOwnProperty(e)) {
                if (e == t) for (let e in n) n.hasOwnProperty(e) && (a[e] = n[e]);
                n.hasOwnProperty(e) || (a[e] = i[e]);
              }
            let o = r[e];
            return (
              (r[e] = a),
              x.languages.DFS(x.languages, function (t, n) {
                n === o && t != e && (this[t] = a);
              }),
              a
            );
          },
          DFS: function e(t, n, r, i) {
            i ||= {};
            let a = x.util.objId;
            for (let o in t)
              if (t.hasOwnProperty(o)) {
                n.call(t, o, t[o], r || o);
                let s = t[o],
                  c = x.util.type(s);
                c === 'Object' && !i[a(s)]
                  ? ((i[a(s)] = !0), e(s, n, null, i))
                  : c === 'Array' && !i[a(s)] && ((i[a(s)] = !0), e(s, n, o, i));
              }
          },
        },
        plugins: {},
        highlight: function (e, t, n) {
          let r = {
            code: e,
            grammar: t,
            language: n,
          };
          return (
            x.hooks.run('before-tokenize', r),
            (r.tokens = x.tokenize(r.code, r.grammar)),
            x.hooks.run('after-tokenize', r),
            he.stringify(x.util.encode(r.tokens), r.language)
          );
        },
        matchGrammar: function (e, t, n, r, i, a, o) {
          for (let g in n) {
            if (!n.hasOwnProperty(g) || !n[g]) continue;
            if (g == o) return;
            let v = n[g];
            v = x.util.type(v) === 'Array' ? v : [v];
            for (let o = 0; o < v.length; ++o) {
              let C = v[o],
                D = C.inside,
                O = !!C.lookbehind,
                k = !!C.greedy,
                A = 0,
                P = C.alias;
              if (k && !C.pattern.global) {
                let e = C.pattern.toString().match(/[imuy]*$/)[0];
                C.pattern = RegExp(C.pattern.source, e + 'g');
              }
              C = C.pattern || C;
              for (let o = r, v = i; o < t.length; v += t[o].length, ++o) {
                let r = t[o];
                if (t.length > e.length) return;
                if (r instanceof he) continue;
                if (k && o != t.length - 1) {
                  C.lastIndex = v;
                  var s = C.exec(e);
                  if (!s) break;
                  var c = s.index + (O ? s[1].length : 0),
                    l = s.index + s[0].length,
                    u = o,
                    d = v;
                  for (let e = t.length; u < e && (d < l || (!t[u].type && !t[u - 1].greedy)); ++u)
                    ((d += t[u].length), c >= d && (++o, (v = d)));
                  if (t[o] instanceof he) continue;
                  ((f = u - o), (r = e.slice(v, d)), (s.index -= v));
                } else {
                  C.lastIndex = 0;
                  var s = C.exec(r),
                    f = 1;
                }
                if (!s) {
                  if (a) break;
                  continue;
                }
                O && (A = s[1] ? s[1].length : 0);
                var c = s.index + A,
                  s = s[0].slice(A),
                  l = c + s.length,
                  p = r.slice(0, c),
                  h = r.slice(l);
                let i = [o, f];
                p && (++o, (v += p.length), i.push(p));
                let L = new he(g, D ? x.tokenize(s, D) : s, P, s, k);
                if (
                  (i.push(L),
                  h && i.push(h),
                  Array.prototype.splice.apply(t, i),
                  f != 1 && x.matchGrammar(e, t, n, o, v, !0, g),
                  a)
                )
                  break;
              }
            }
          }
        },
        tokenize: function (e, t) {
          let n = [e],
            r = t.rest;
          if (r) {
            for (let e in r) t[e] = r[e];
            delete t.rest;
          }
          return (x.matchGrammar(e, n, t, 0, 0, !1), n);
        },
        hooks: {
          all: {},
          add: function (e, t) {
            let n = x.hooks.all;
            ((n[e] = n[e] || []), n[e].push(t));
          },
          run: function (e, t) {
            let n = x.hooks.all[e];
            if (!(!n || !n.length)) for (var r = 0, i; (i = n[r++]);) i(t);
          },
        },
        Token: he,
      };
    ((x.languages.clike = {
      comment: [
        {
          pattern: /(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,
          lookbehind: !0,
        },
        {
          pattern: /(^|[^\\:])\/\/.*/,
          lookbehind: !0,
          greedy: !0,
        },
      ],
      string: {
        pattern: /(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,
        greedy: !0,
      },
      'class-name': {
        pattern:
          /((?:\b(?:class|interface|extends|implements|trait|instanceof|new)\s+)|(?:catch\s+\())[\w.\\]+/i,
        lookbehind: !0,
        inside: { punctuation: /[.\\]/ },
      },
      keyword:
        /\b(?:if|else|while|do|for|return|in|instanceof|function|new|try|throw|catch|finally|null|break|continue)\b/,
      boolean: /\b(?:true|false)\b/,
      function: /\w+(?=\()/,
      number: /\b0x[\da-f]+\b|(?:\b\d+\.?\d*|\B\.\d+)(?:e[+-]?\d+)?/i,
      operator: /--?|\+\+?|!=?=?|<=?|>=?|==?=?|&&?|\|\|?|\?|\*|\/|~|\^|%/,
      punctuation: /[{}[\];(),.:]/,
    }),
      (x.languages.javascript = x.languages.extend('clike', {
        'class-name': [
          x.languages.clike['class-name'],
          {
            pattern:
              /(^|[^$\w\xA0-\uFFFF])[_$A-Z\xA0-\uFFFF][$\w\xA0-\uFFFF]*(?=\.(?:prototype|constructor))/,
            lookbehind: !0,
          },
        ],
        keyword: [
          {
            pattern: /((?:^|})\s*)(?:catch|finally)\b/,
            lookbehind: !0,
          },
          {
            pattern:
              /(^|[^.])\b(?:as|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,
            lookbehind: !0,
          },
        ],
        number:
          /\b(?:(?:0[xX](?:[\dA-Fa-f](?:_[\dA-Fa-f])?)+|0[bB](?:[01](?:_[01])?)+|0[oO](?:[0-7](?:_[0-7])?)+)n?|(?:\d(?:_\d)?)+n|NaN|Infinity)\b|(?:\b(?:\d(?:_\d)?)+\.?(?:\d(?:_\d)?)*|\B\.(?:\d(?:_\d)?)+)(?:[Ee][+-]?(?:\d(?:_\d)?)+)?/,
        function: /[_$a-zA-Z\xA0-\uFFFF][$\w\xA0-\uFFFF]*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,
        operator:
          /-[-=]?|\+[+=]?|!=?=?|<<?=?|>>?>?=?|=(?:==?|>)?|&[&=]?|\|[|=]?|\*\*?=?|\/=?|~|\^=?|%=?|\?|\.{3}/,
      })),
      (x.languages.javascript['class-name'][0].pattern =
        /(\b(?:class|interface|extends|implements|instanceof|new)\s+)[\w.\\]+/),
      x.languages.insertBefore('javascript', 'keyword', {
        regex: {
          pattern:
            /((?:^|[^$\w\xA0-\uFFFF."'\])\s])\s*)\/(\[(?:[^\]\\\r\n]|\\.)*]|\\.|[^/\\\[\r\n])+\/[gimyus]{0,6}(?=\s*($|[\r\n,.;})\]]))/,
          lookbehind: !0,
          greedy: !0,
        },
        'function-variable': {
          pattern:
            /[_$a-zA-Z\xA0-\uFFFF][$\w\xA0-\uFFFF]*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|[_$a-zA-Z\xA0-\uFFFF][$\w\xA0-\uFFFF]*)\s*=>))/,
          alias: 'function',
        },
        parameter: [
          {
            pattern:
              /(function(?:\s+[_$A-Za-z\xA0-\uFFFF][$\w\xA0-\uFFFF]*)?\s*\(\s*)(?!\s)(?:[^()]|\([^()]*\))+?(?=\s*\))/,
            lookbehind: !0,
            inside: x.languages.javascript,
          },
          {
            pattern: /[_$a-z\xA0-\uFFFF][$\w\xA0-\uFFFF]*(?=\s*=>)/i,
            inside: x.languages.javascript,
          },
          {
            pattern: /(\(\s*)(?!\s)(?:[^()]|\([^()]*\))+?(?=\s*\)\s*=>)/,
            lookbehind: !0,
            inside: x.languages.javascript,
          },
          {
            pattern:
              /((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:[_$A-Za-z\xA0-\uFFFF][$\w\xA0-\uFFFF]*\s*)\(\s*)(?!\s)(?:[^()]|\([^()]*\))+?(?=\s*\)\s*\{)/,
            lookbehind: !0,
            inside: x.languages.javascript,
          },
        ],
        constant: /\b[A-Z](?:[A-Z_]|\dx?)*\b/,
      }),
      x.languages.markup && x.languages.markup.tag.addInlined('script', 'javascript'),
      (x.languages.js = x.languages.javascript),
      (x.languages.typescript = x.languages.extend('javascript', {
        keyword:
          /\b(?:abstract|as|async|await|break|case|catch|class|const|constructor|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|is|keyof|let|module|namespace|new|null|of|package|private|protected|public|readonly|return|require|set|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\b/,
        builtin:
          /\b(?:string|Function|any|number|boolean|Array|symbol|console|Promise|unknown|never)\b/,
      })),
      (x.languages.ts = x.languages.typescript));
    function he(e, t, n, r, i) {
      ((this.type = e),
        (this.content = t),
        (this.alias = n),
        (this.length = (r || '').length | 0),
        (this.greedy = !!i));
    }
    he.stringify = function (e, t) {
      return typeof e == 'string'
        ? e
        : Array.isArray(e)
          ? e
              .map(function (e) {
                return he.stringify(e, t);
              })
              .join('')
          : Mp(e.type)(e.content);
    };
    function Mp(e) {
      return Gs[e] || Lp;
    }
    function Qs(e) {
      return $p(e, x.languages.javascript);
    }
    function $p(e, t) {
      return x
        .tokenize(e, t)
        .map((e) => he.stringify(e))
        .join('');
    }
    var Js = _(ws());
    function Ws(e) {
      return (0, Js.default)(e);
    }
    var pn = class e {
        static read(t) {
          let n;
          try {
            n = Hs.default.readFileSync(t, 'utf-8');
          } catch {
            return null;
          }
          return e.fromContent(n);
        }
        static fromContent(t) {
          let n = t.split(/\r?\n/);
          return new e(1, n);
        }
        constructor(e, t) {
          ((this.firstLineNumber = e), (this.lines = t));
        }
        get lastLineNumber() {
          return this.firstLineNumber + this.lines.length - 1;
        }
        mapLineAt(t, n) {
          if (t < this.firstLineNumber || t > this.lines.length + this.firstLineNumber) return this;
          let r = t - this.firstLineNumber,
            i = [...this.lines];
          return ((i[r] = n(i[r])), new e(this.firstLineNumber, i));
        }
        mapLines(t) {
          return new e(
            this.firstLineNumber,
            this.lines.map((e, n) => t(e, this.firstLineNumber + n)),
          );
        }
        lineAt(e) {
          return this.lines[e - this.firstLineNumber];
        }
        prependSymbolAt(e, t) {
          return this.mapLines((n, r) => (r === e ? `${t} ${n}` : `  ${n}`));
        }
        slice(t, n) {
          let r = this.lines.slice(t - 1, n).join('\n');
          return new e(t, Ws(r).split('\n'));
        }
        highlight() {
          let t = Qs(this.toString());
          return new e(this.firstLineNumber, t.split('\n'));
        }
        toString() {
          return this.lines.join('\n');
        }
      },
      qp = {
        red: de,
        gray: Jt,
        dim: ke,
        bold: K,
        underline: X,
        highlightSource: (e) => e.highlight(),
      },
      Vp = {
        red: (e) => e,
        gray: (e) => e,
        dim: (e) => e,
        bold: (e) => e,
        underline: (e) => e,
        highlightSource: (e) => e,
      };
    function jp({ message: e, originalMethod: t, isPanic: n, callArguments: r }) {
      return {
        functionName: `prisma.${t}()`,
        message: e,
        isPanic: n ?? !1,
        callArguments: r,
      };
    }
    function Bp({ callsite: e, message: t, originalMethod: n, isPanic: r, callArguments: i }, a) {
      let o = jp({
        message: t,
        originalMethod: n,
        isPanic: r,
        callArguments: i,
      });
      if (!e || typeof window < 'u' || process.env.NODE_ENV === 'production') return o;
      let s = e.getLocation();
      if (!s || !s.lineNumber || !s.columnNumber) return o;
      let c = Math.max(1, s.lineNumber - 3),
        l = pn.read(s.fileName)?.slice(c, s.lineNumber),
        u = l?.lineAt(s.lineNumber);
      if (l && u) {
        let e = Gp(u),
          t = Up(u);
        if (!t) return o;
        ((o.functionName = `${t.code})`),
          (o.location = s),
          r || (l = l.mapLineAt(s.lineNumber, (e) => e.slice(0, t.openingBraceIndex))),
          (l = a.highlightSource(l)));
        let n = String(l.lastLineNumber).length;
        if (
          ((o.contextLines = l
            .mapLines((e, t) => a.gray(String(t).padStart(n)) + ' ' + e)
            .mapLines((e) => a.dim(e))
            .prependSymbolAt(s.lineNumber, a.bold(a.red('→')))),
          i)
        ) {
          let t = e + n + 1;
          ((t += 2), (o.callArguments = (0, Ks.default)(i, t).slice(t)));
        }
      }
      return o;
    }
    function Up(e) {
      let t = Object.keys(Xt.ModelAction).join('|'),
        n = new RegExp(String.raw`\.(${t})\(`).exec(e);
      if (n) {
        let t = n.index + n[0].length,
          r = e.lastIndexOf(' ', n.index) + 1;
        return {
          code: e.slice(r, t),
          openingBraceIndex: t,
        };
      }
      return null;
    }
    function Gp(e) {
      let t = 0;
      for (let n = 0; n < e.length; n++) {
        if (e.charAt(n) !== ' ') return t;
        t++;
      }
      return t;
    }
    function Qp(
      { functionName: e, location: t, message: n, isPanic: r, contextLines: i, callArguments: a },
      o,
    ) {
      let s = [''],
        c = t ? ' in' : ':';
      if (
        (r
          ? (s.push(
              o.red(
                `Oops, an unknown error occurred! This is ${o.bold('on us')}, you did nothing wrong.`,
              ),
            ),
            s.push(o.red(`It occurred in the ${o.bold(`\`${e}\``)} invocation${c}`)))
          : s.push(o.red(`Invalid ${o.bold(`\`${e}\``)} invocation${c}`)),
        t && s.push(o.underline(Jp(t))),
        i)
      ) {
        s.push('');
        let e = [i.toString()];
        (a && (e.push(a), e.push(o.dim(')'))), s.push(e.join('')), a && s.push(''));
      } else (s.push(''), a && s.push(a), s.push(''));
      return (s.push(n), s.join('\n'));
    }
    function Jp(e) {
      let t = [e.fileName];
      return (
        e.lineNumber && t.push(String(e.lineNumber)),
        e.columnNumber && t.push(String(e.columnNumber)),
        t.join(':')
      );
    }
    function dn(e) {
      let t = e.showColors ? qp : Vp,
        n;
      return ((n = Bp(e, t)), Qp(n, t));
    }
    var ra = _(qi());
    function Xs(e, t, n) {
      let r = Kp(Wp(ea(e)));
      r ? mn(r, t, n) : t.addErrorMessage(() => 'Unknown error');
    }
    function ea(e) {
      return e.errors.flatMap((e) => (e.kind === 'Union' ? ea(e) : [e]));
    }
    function Wp(e) {
      let t = /* @__PURE__ */ new Map(),
        n = [];
      for (let r of e) {
        if (r.kind !== 'InvalidArgumentType') {
          n.push(r);
          continue;
        }
        let e = `${r.selectionPath.join('.')}:${r.argumentPath.join('.')}`,
          i = t.get(e);
        i
          ? t.set(e, {
              ...r,
              argument: {
                ...r.argument,
                typeNames: Hp(i.argument.typeNames, r.argument.typeNames),
              },
            })
          : t.set(e, r);
      }
      return (n.push(...t.values()), n);
    }
    function Hp(e, t) {
      return [...new Set(e.concat(t))];
    }
    function Kp(e) {
      return Di(e, (e, t) => {
        let n = zs(e),
          r = zs(t);
        return n === r ? Zs(e) - Zs(t) : n - r;
      });
    }
    function zs(e) {
      let t = 0;
      return (
        Array.isArray(e.selectionPath) && (t += e.selectionPath.length),
        Array.isArray(e.argumentPath) && (t += e.argumentPath.length),
        t
      );
    }
    function Zs(e) {
      switch (e.kind) {
        case 'InvalidArgumentValue':
        case 'ValueTooLarge':
          return 20;
        case 'InvalidArgumentType':
          return 10;
        case 'RequiredArgumentMissing':
          return -10;
        default:
          return 0;
      }
    }
    var pe = class {
        constructor(e, t) {
          ((this.name = e), (this.value = t), (this.isRequired = !1));
        }
        makeRequired() {
          return ((this.isRequired = !0), this);
        }
        write(e) {
          let {
            colors: { green: t },
          } = e.context;
          (e.addMarginSymbol(t(this.isRequired ? '+' : '?')),
            e.write(t(this.name)),
            this.isRequired || e.write(t('?')),
            e.write(t(': ')),
            typeof this.value == 'string' ? e.write(t(this.value)) : e.write(this.value));
        }
      },
      Tt = class {
        constructor(e = 0, t) {
          ((this.context = t),
            (this.lines = []),
            (this.currentLine = ''),
            (this.currentIndent = 0),
            (this.currentIndent = e));
        }
        write(e) {
          return (typeof e == 'string' ? (this.currentLine += e) : e.write(this), this);
        }
        writeJoined(e, t, n = (e, t) => t.write(e)) {
          let r = t.length - 1;
          for (let i = 0; i < t.length; i++) (n(t[i], this), i !== r && this.write(e));
          return this;
        }
        writeLine(e) {
          return this.write(e).newLine();
        }
        newLine() {
          (this.lines.push(this.indentedCurrentLine()),
            (this.currentLine = ''),
            (this.marginSymbol = void 0));
          let e = this.afterNextNewLineCallback;
          return ((this.afterNextNewLineCallback = void 0), e?.(), this);
        }
        withIndent(e) {
          return (this.indent(), e(this), this.unindent(), this);
        }
        afterNextNewline(e) {
          return ((this.afterNextNewLineCallback = e), this);
        }
        indent() {
          return (this.currentIndent++, this);
        }
        unindent() {
          return (this.currentIndent > 0 && this.currentIndent--, this);
        }
        addMarginSymbol(e) {
          return ((this.marginSymbol = e), this);
        }
        toString() {
          return this.lines.concat(this.indentedCurrentLine()).join('\n');
        }
        getCurrentLineLength() {
          return this.currentLine.length;
        }
        indentedCurrentLine() {
          let e = this.currentLine.padStart(this.currentLine.length + 2 * this.currentIndent);
          return this.marginSymbol ? this.marginSymbol + e.slice(1) : e;
        }
      },
      fn = class {
        constructor(e) {
          this.value = e;
        }
        write(e) {
          e.write(this.value);
        }
        markAsError() {
          this.value.markAsError();
        }
      },
      gn = (e) => e,
      hn = {
        bold: gn,
        red: gn,
        green: gn,
        dim: gn,
        enabled: !1,
      },
      ta = {
        bold: K,
        red: de,
        green: Ve,
        dim: ke,
        enabled: !0,
      },
      Rt = {
        write(e) {
          e.writeLine(',');
        },
      },
      Re = class {
        constructor(e) {
          ((this.contents = e), (this.isUnderlined = !1), (this.color = (e) => e));
        }
        underline() {
          return ((this.isUnderlined = !0), this);
        }
        setColor(e) {
          return ((this.color = e), this);
        }
        write(e) {
          let t = e.getCurrentLineLength();
          (e.write(this.color(this.contents)),
            this.isUnderlined &&
              e.afterNextNewline(() => {
                e.write(' '.repeat(t)).writeLine(this.color('~'.repeat(this.contents.length)));
              }));
        }
      },
      ze = class {
        constructor() {
          this.hasError = !1;
        }
        markAsError() {
          return ((this.hasError = !0), this);
        }
      },
      Ct = class extends ze {
        constructor() {
          (super(...arguments), (this.items = []));
        }
        addItem(e) {
          return (this.items.push(new fn(e)), this);
        }
        getField(e) {
          return this.items[e];
        }
        getPrintWidth() {
          return this.items.length === 0
            ? 2
            : Math.max(...this.items.map((e) => e.value.getPrintWidth())) + 2;
        }
        write(e) {
          if (this.items.length === 0) {
            this.writeEmpty(e);
            return;
          }
          this.writeWithItems(e);
        }
        writeEmpty(e) {
          let t = new Re('[]');
          (this.hasError && t.setColor(e.context.colors.red).underline(), e.write(t));
        }
        writeWithItems(e) {
          let { colors: t } = e.context;
          (e
            .writeLine('[')
            .withIndent(() => e.writeJoined(Rt, this.items).newLine())
            .write(']'),
            this.hasError &&
              e.afterNextNewline(() => {
                e.writeLine(t.red('~'.repeat(this.getPrintWidth())));
              }));
        }
        asObject() {}
      },
      St = class e extends ze {
        constructor() {
          (super(...arguments), (this.fields = {}), (this.suggestions = []));
        }
        addField(e) {
          this.fields[e.name] = e;
        }
        addSuggestion(e) {
          this.suggestions.push(e);
        }
        getField(e) {
          return this.fields[e];
        }
        getDeepField(t) {
          let [n, ...r] = t,
            i = this.getField(n);
          if (!i) return;
          let a = i;
          for (let t of r) {
            let n;
            if (
              (a.value instanceof e
                ? (n = a.value.getField(t))
                : a.value instanceof Ct && (n = a.value.getField(Number(t))),
              !n)
            )
              return;
            a = n;
          }
          return a;
        }
        getDeepFieldValue(e) {
          return e.length === 0 ? this : this.getDeepField(e)?.value;
        }
        hasField(e) {
          return !!this.getField(e);
        }
        removeAllFields() {
          this.fields = {};
        }
        removeField(e) {
          delete this.fields[e];
        }
        getFields() {
          return this.fields;
        }
        isEmpty() {
          return Object.keys(this.fields).length === 0;
        }
        getFieldValue(e) {
          return this.getField(e)?.value;
        }
        getDeepSubSelectionValue(t) {
          let n = this;
          for (let r of t) {
            if (!(n instanceof e)) return;
            let t = n.getSubSelectionValue(r);
            if (!t) return;
            n = t;
          }
          return n;
        }
        getDeepSelectionParent(t) {
          let n = this.getSelectionParent();
          if (!n) return;
          let r = n;
          for (let n of t) {
            let t = r.value.getFieldValue(n);
            if (!t || !(t instanceof e)) return;
            let i = t.getSelectionParent();
            if (!i) return;
            r = i;
          }
          return r;
        }
        getSelectionParent() {
          let e = this.getField('select')?.value.asObject();
          if (e)
            return {
              kind: 'select',
              value: e,
            };
          let t = this.getField('include')?.value.asObject();
          if (t)
            return {
              kind: 'include',
              value: t,
            };
        }
        getSubSelectionValue(e) {
          return this.getSelectionParent()?.value.fields[e].value;
        }
        getPrintWidth() {
          let e = Object.values(this.fields);
          return e.length == 0 ? 2 : Math.max(...e.map((e) => e.getPrintWidth())) + 2;
        }
        write(e) {
          let t = Object.values(this.fields);
          if (t.length === 0 && this.suggestions.length === 0) {
            this.writeEmpty(e);
            return;
          }
          this.writeWithContents(e, t);
        }
        asObject() {
          return this;
        }
        writeEmpty(e) {
          let t = new Re('{}');
          (this.hasError && t.setColor(e.context.colors.red).underline(), e.write(t));
        }
        writeWithContents(e, t) {
          (e.writeLine('{').withIndent(() => {
            e.writeJoined(Rt, [...t, ...this.suggestions]).newLine();
          }),
            e.write('}'),
            this.hasError &&
              e.afterNextNewline(() => {
                e.writeLine(e.context.colors.red('~'.repeat(this.getPrintWidth())));
              }));
        }
      },
      W = class extends ze {
        constructor(e) {
          (super(), (this.text = e));
        }
        getPrintWidth() {
          return this.text.length;
        }
        write(e) {
          let t = new Re(this.text);
          (this.hasError && t.underline().setColor(e.context.colors.red), e.write(t));
        }
        asObject() {}
      },
      or = class {
        constructor() {
          this.fields = [];
        }
        addField(e, t) {
          return (
            this.fields.push({
              write(n) {
                let { green: r, dim: i } = n.context.colors;
                n.write(r(i(`${e}: ${t}`))).addMarginSymbol(r(i('+')));
              },
            }),
            this
          );
        }
        write(e) {
          let {
            colors: { green: t },
          } = e.context;
          e.writeLine(t('{'))
            .withIndent(() => {
              e.writeJoined(Rt, this.fields).newLine();
            })
            .write(t('}'))
            .addMarginSymbol(t('+'));
        }
      };
    function mn(e, t, n) {
      switch (e.kind) {
        case 'MutuallyExclusiveFields':
          zp(e, t);
          break;
        case 'IncludeOnScalar':
          Zp(e, t);
          break;
        case 'EmptySelection':
          Xp(e, t, n);
          break;
        case 'UnknownSelectionField':
          nd(e, t);
          break;
        case 'InvalidSelectionValue':
          id(e, t);
          break;
        case 'UnknownArgument':
          od(e, t);
          break;
        case 'UnknownInputField':
          sd(e, t);
          break;
        case 'RequiredArgumentMissing':
          ad(e, t);
          break;
        case 'InvalidArgumentType':
          ld(e, t);
          break;
        case 'InvalidArgumentValue':
          ud(e, t);
          break;
        case 'ValueTooLarge':
          cd(e, t);
          break;
        case 'SomeFieldsMissing':
          pd(e, t);
          break;
        case 'TooManyFieldsGiven':
          dd(e, t);
          break;
        case 'Union':
          Xs(e, t, n);
          break;
        default:
          throw Error('not implemented: ' + e.kind);
      }
    }
    function zp(e, t) {
      let n = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
      (n && (n.getField(e.firstField)?.markAsError(), n.getField(e.secondField)?.markAsError()),
        t.addErrorMessage(
          (t) =>
            `Please ${t.bold('either')} use ${t.green(`\`${e.firstField}\``)} or ${t.green(`\`${e.secondField}\``)}, but ${t.red('not both')} at the same time.`,
        ));
    }
    function Zp(e, t) {
      let [n, r] = sr(e.selectionPath),
        i = e.outputType,
        a = t.arguments.getDeepSelectionParent(n)?.value;
      if (a && (a.getField(r)?.markAsError(), i))
        for (let e of i.fields) e.isRelation && a.addSuggestion(new pe(e.name, 'true'));
      t.addErrorMessage((e) => {
        let t = `Invalid scalar field ${e.red(`\`${r}\``)} for ${e.bold('include')} statement`;
        return (
          (t += i ? ` on model ${e.bold(i.name)}. ${ar(e)}` : '.'),
          (t += `
Note that ${e.bold('include')} statements only accept relation fields.`),
          t
        );
      });
    }
    function Xp(e, t, n) {
      let r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
      if (r) {
        let n = r.getField('omit')?.value.asObject();
        if (n) {
          ed(e, t, n);
          return;
        }
        if (r.hasField('select')) {
          td(e, t);
          return;
        }
      }
      if (n?.[xt(e.outputType.name)]) {
        rd(e, t);
        return;
      }
      t.addErrorMessage(() => `Unknown field at "${e.selectionPath.join('.')} selection"`);
    }
    function ed(e, t, n) {
      n.removeAllFields();
      for (let t of e.outputType.fields) n.addSuggestion(new pe(t.name, 'false'));
      t.addErrorMessage(
        (t) =>
          `The ${t.red('omit')} statement includes every field of the model ${t.bold(e.outputType.name)}. At least one field must be included in the result`,
      );
    }
    function td(e, t) {
      let n = e.outputType,
        r = t.arguments.getDeepSelectionParent(e.selectionPath)?.value,
        i = r?.isEmpty() ?? !1;
      (r && (r.removeAllFields(), oa(r, n)),
        t.addErrorMessage((e) =>
          i
            ? `The ${e.red('`select`')} statement for type ${e.bold(n.name)} must not be empty. ${ar(e)}`
            : `The ${e.red('`select`')} statement for type ${e.bold(n.name)} needs ${e.bold('at least one truthy value')}.`,
        ));
    }
    function rd(e, t) {
      let n = new or();
      for (let t of e.outputType.fields) t.isRelation || n.addField(t.name, 'false');
      let r = new pe('omit', n).makeRequired();
      if (e.selectionPath.length === 0) t.arguments.addSuggestion(r);
      else {
        let [n, i] = sr(e.selectionPath),
          a = t.arguments.getDeepSelectionParent(n)?.value.asObject()?.getField(i);
        if (a) {
          let e = a?.value.asObject() ?? new St();
          (e.addSuggestion(r), (a.value = e));
        }
      }
      t.addErrorMessage(
        (t) =>
          `The global ${t.red('omit')} configuration excludes every field of the model ${t.bold(e.outputType.name)}. At least one field must be included in the result`,
      );
    }
    function nd(e, t) {
      let n = sa(e.selectionPath, t);
      if (n.parentKind !== 'unknown') {
        n.field.markAsError();
        let t = n.parent;
        switch (n.parentKind) {
          case 'select':
            oa(t, e.outputType);
            break;
          case 'include':
            md(t, e.outputType);
            break;
          case 'omit':
            fd(t, e.outputType);
        }
      }
      t.addErrorMessage((t) => {
        let r = [`Unknown field ${t.red(`\`${n.fieldName}\``)}`];
        return (
          n.parentKind !== 'unknown' && r.push(`for ${t.bold(n.parentKind)} statement`),
          r.push(`on model ${t.bold(`\`${e.outputType.name}\``)}.`),
          r.push(ar(t)),
          r.join(' ')
        );
      });
    }
    function id(e, t) {
      let n = sa(e.selectionPath, t);
      (n.parentKind !== 'unknown' && n.field.value.markAsError(),
        t.addErrorMessage(
          (t) =>
            `Invalid value for selection field \`${t.red(n.fieldName)}\`: ${e.underlyingError}`,
        ));
    }
    function od(e, t) {
      let n = e.argumentPath[0],
        r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
      (r && (r.getField(n)?.markAsError(), gd(r, e.arguments)),
        t.addErrorMessage((t) =>
          na(
            t,
            n,
            e.arguments.map((e) => e.name),
          ),
        ));
    }
    function sd(e, t) {
      let [n, r] = sr(e.argumentPath),
        i = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
      if (i) {
        i.getDeepField(e.argumentPath)?.markAsError();
        let t = i.getDeepFieldValue(n)?.asObject();
        t && aa(t, e.inputType);
      }
      t.addErrorMessage((t) =>
        na(
          t,
          r,
          e.inputType.fields.map((e) => e.name),
        ),
      );
    }
    function na(e, t, n) {
      let r = [`Unknown argument \`${e.red(t)}\`.`],
        i = yd(t, n);
      return (
        i && r.push(`Did you mean \`${e.green(i)}\`?`),
        n.length > 0 && r.push(ar(e)),
        r.join(' ')
      );
    }
    function ad(e, t) {
      let n;
      t.addErrorMessage((e) =>
        n?.value instanceof W && n.value.text === 'null'
          ? `Argument \`${e.green(a)}\` must not be ${e.red('null')}.`
          : `Argument \`${e.green(a)}\` is missing.`,
      );
      let r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
      if (!r) return;
      let [i, a] = sr(e.argumentPath),
        o = new or(),
        s = r.getDeepFieldValue(i)?.asObject();
      if (s) {
        if (
          ((n = s.getField(a)),
          n && s.removeField(a),
          e.inputTypes.length === 1 && e.inputTypes[0].kind === 'object')
        ) {
          for (let t of e.inputTypes[0].fields) o.addField(t.name, t.typeNames.join(' | '));
          s.addSuggestion(new pe(a, o).makeRequired());
        } else {
          let t = e.inputTypes.map(ia).join(' | ');
          s.addSuggestion(new pe(a, t).makeRequired());
        }
      }
    }
    function ia(e) {
      return e.kind === 'list' ? `${ia(e.elementType)}[]` : e.name;
    }
    function ld(e, t) {
      let n = e.argument.name,
        r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
      (r && r.getDeepFieldValue(e.argumentPath)?.markAsError(),
        t.addErrorMessage((t) => {
          let r = yn(
            'or',
            e.argument.typeNames.map((e) => t.green(e)),
          );
          return `Argument \`${t.bold(n)}\`: Invalid value provided. Expected ${r}, provided ${t.red(e.inferredType)}.`;
        }));
    }
    function ud(e, t) {
      let n = e.argument.name,
        r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
      (r && r.getDeepFieldValue(e.argumentPath)?.markAsError(),
        t.addErrorMessage((t) => {
          let r = [`Invalid value for argument \`${t.bold(n)}\``];
          if (
            (e.underlyingError && r.push(`: ${e.underlyingError}`),
            r.push('.'),
            e.argument.typeNames.length > 0)
          ) {
            let n = yn(
              'or',
              e.argument.typeNames.map((e) => t.green(e)),
            );
            r.push(` Expected ${n}.`);
          }
          return r.join('');
        }));
    }
    function cd(e, t) {
      let n = e.argument.name,
        r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject(),
        i;
      if (r) {
        let t = r.getDeepField(e.argumentPath)?.value;
        (t?.markAsError(), t instanceof W && (i = t.text));
      }
      t.addErrorMessage((e) => {
        let t = ['Unable to fit value'];
        return (
          i && t.push(e.red(i)),
          t.push(`into a 64-bit signed integer for field \`${e.bold(n)}\``),
          t.join(' ')
        );
      });
    }
    function pd(e, t) {
      let n = e.argumentPath[e.argumentPath.length - 1],
        r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
      if (r) {
        let t = r.getDeepFieldValue(e.argumentPath)?.asObject();
        t && aa(t, e.inputType);
      }
      t.addErrorMessage((t) => {
        let r = [`Argument \`${t.bold(n)}\` of type ${t.bold(e.inputType.name)} needs`];
        return (
          e.constraints.minFieldCount === 1
            ? e.constraints.requiredFields
              ? r.push(
                  `${t.green('at least one of')} ${yn(
                    'or',
                    e.constraints.requiredFields.map((e) => `\`${t.bold(e)}\``),
                  )} arguments.`,
                )
              : r.push(`${t.green('at least one')} argument.`)
            : r.push(`${t.green(`at least ${e.constraints.minFieldCount}`)} arguments.`),
          r.push(ar(t)),
          r.join(' ')
        );
      });
    }
    function dd(e, t) {
      let n = e.argumentPath[e.argumentPath.length - 1],
        r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject(),
        i = [];
      if (r) {
        let t = r.getDeepFieldValue(e.argumentPath)?.asObject();
        t && (t.markAsError(), (i = Object.keys(t.getFields())));
      }
      t.addErrorMessage((t) => {
        let r = [`Argument \`${t.bold(n)}\` of type ${t.bold(e.inputType.name)} needs`];
        return (
          e.constraints.minFieldCount === 1 && e.constraints.maxFieldCount == 1
            ? r.push(`${t.green('exactly one')} argument,`)
            : e.constraints.maxFieldCount == 1
              ? r.push(`${t.green('at most one')} argument,`)
              : r.push(`${t.green(`at most ${e.constraints.maxFieldCount}`)} arguments,`),
          r.push(
            `but you provided ${yn(
              'and',
              i.map((e) => t.red(e)),
            )}. Please choose`,
          ),
          e.constraints.maxFieldCount === 1
            ? r.push('one.')
            : r.push(`${e.constraints.maxFieldCount}.`),
          r.join(' ')
        );
      });
    }
    function oa(e, t) {
      for (let n of t.fields) e.hasField(n.name) || e.addSuggestion(new pe(n.name, 'true'));
    }
    function md(e, t) {
      for (let n of t.fields)
        n.isRelation && !e.hasField(n.name) && e.addSuggestion(new pe(n.name, 'true'));
    }
    function fd(e, t) {
      for (let n of t.fields)
        !e.hasField(n.name) && !n.isRelation && e.addSuggestion(new pe(n.name, 'true'));
    }
    function gd(e, t) {
      for (let n of t)
        e.hasField(n.name) || e.addSuggestion(new pe(n.name, n.typeNames.join(' | ')));
    }
    function sa(e, t) {
      let [n, r] = sr(e),
        i = t.arguments.getDeepSubSelectionValue(n)?.asObject();
      if (!i)
        return {
          parentKind: 'unknown',
          fieldName: r,
        };
      let a = i.getFieldValue('select')?.asObject(),
        o = i.getFieldValue('include')?.asObject(),
        s = i.getFieldValue('omit')?.asObject(),
        c = a?.getField(r);
      return a && c
        ? {
            parentKind: 'select',
            parent: a,
            field: c,
            fieldName: r,
          }
        : ((c = o?.getField(r)),
          o && c
            ? {
                parentKind: 'include',
                field: c,
                parent: o,
                fieldName: r,
              }
            : ((c = s?.getField(r)),
              s && c
                ? {
                    parentKind: 'omit',
                    field: c,
                    parent: s,
                    fieldName: r,
                  }
                : {
                    parentKind: 'unknown',
                    fieldName: r,
                  }));
    }
    function aa(e, t) {
      if (t.kind === 'object')
        for (let n of t.fields)
          e.hasField(n.name) || e.addSuggestion(new pe(n.name, n.typeNames.join(' | ')));
    }
    function sr(e) {
      let t = [...e],
        n = t.pop();
      if (!n) throw Error('unexpected empty path');
      return [t, n];
    }
    function ar({ green: e, enabled: t }) {
      return 'Available options are ' + (t ? `listed in ${e('green')}` : 'marked with ?') + '.';
    }
    function yn(e, t) {
      if (t.length === 1) return t[0];
      let n = [...t],
        r = n.pop();
      return `${n.join(', ')} ${e} ${r}`;
    }
    var hd = 3;
    function yd(e, t) {
      let n = 1 / 0,
        r;
      for (let i of t) {
        let t = (0, ra.default)(e, i);
        t > hd || (t < n && ((n = t), (r = i)));
      }
      return r;
    }
    function la(e) {
      return e.substring(0, 1).toLowerCase() + e.substring(1);
    }
    var lr = class {
      constructor(e, t, n, r, i) {
        ((this.modelName = e),
          (this.name = t),
          (this.typeName = n),
          (this.isList = r),
          (this.isEnum = i));
      }
      _toGraphQLInputType() {
        return `${this.isList ? 'List' : ''}${this.isEnum ? 'Enum' : ''}${this.typeName}FieldRefInput<${this.modelName}>`;
      }
    };
    function At(e) {
      return e instanceof lr;
    }
    var bn = Symbol(),
      Vi = /* @__PURE__ */ new WeakMap(),
      $e = class {
        constructor(e) {
          e === bn
            ? Vi.set(this, `Prisma.${this._getName()}`)
            : Vi.set(this, `new Prisma.${this._getNamespace()}.${this._getName()}()`);
        }
        _getName() {
          return this.constructor.name;
        }
        toString() {
          return Vi.get(this);
        }
      },
      ur = class extends $e {
        _getNamespace() {
          return 'NullTypes';
        }
      },
      cr = class extends ur {};
    ji(cr, 'DbNull');
    var pr = class extends ur {};
    ji(pr, 'JsonNull');
    var dr = class extends ur {};
    ji(dr, 'AnyNull');
    var En = {
      classes: {
        DbNull: cr,
        JsonNull: pr,
        AnyNull: dr,
      },
      instances: {
        DbNull: new cr(bn),
        JsonNull: new pr(bn),
        AnyNull: new dr(bn),
      },
    };
    function ji(e, t) {
      Object.defineProperty(e, 'name', {
        value: t,
        configurable: !0,
      });
    }
    var ua = ': ',
      wn = class {
        constructor(e, t) {
          ((this.name = e), (this.value = t), (this.hasError = !1));
        }
        markAsError() {
          this.hasError = !0;
        }
        getPrintWidth() {
          return this.name.length + this.value.getPrintWidth() + ua.length;
        }
        write(e) {
          let t = new Re(this.name);
          (this.hasError && t.underline().setColor(e.context.colors.red),
            e.write(t).write(ua).write(this.value));
        }
      },
      Bi = class {
        constructor(e) {
          ((this.errorMessages = []), (this.arguments = e));
        }
        write(e) {
          e.write(this.arguments);
        }
        addErrorMessage(e) {
          this.errorMessages.push(e);
        }
        renderAllMessages(e) {
          return this.errorMessages.map((t) => t(e)).join('\n');
        }
      };
    function It(e) {
      return new Bi(ca(e));
    }
    function ca(e) {
      let t = new St();
      for (let [n, r] of Object.entries(e)) {
        let e = new wn(n, pa(r));
        t.addField(e);
      }
      return t;
    }
    function pa(e) {
      return typeof e == 'string'
        ? new W(JSON.stringify(e))
        : typeof e == 'number' || typeof e == 'boolean'
          ? new W(String(e))
          : typeof e == 'bigint'
            ? new W(`${e}n`)
            : e === null
              ? new W('null')
              : e === void 0
                ? new W('undefined')
                : vt(e)
                  ? new W(`new Prisma.Decimal("${e.toFixed()}")`)
                  : e instanceof Uint8Array
                    ? Buffer.isBuffer(e)
                      ? new W(`Buffer.alloc(${e.byteLength})`)
                      : new W(`new Uint8Array(${e.byteLength})`)
                    : e instanceof Date
                      ? new W(`new Date("${un(e) ? e.toISOString() : 'Invalid Date'}")`)
                      : e instanceof $e
                        ? new W(`Prisma.${e._getName()}`)
                        : At(e)
                          ? new W(`prisma.${la(e.modelName)}.$fields.${e.name}`)
                          : Array.isArray(e)
                            ? bd(e)
                            : typeof e == 'object'
                              ? ca(e)
                              : new W(Object.prototype.toString.call(e));
    }
    function bd(e) {
      let t = new Ct();
      for (let n of e) t.addItem(pa(n));
      return t;
    }
    function xn(e, t) {
      let n = t === 'pretty' ? ta : hn;
      return {
        message: e.renderAllMessages(n),
        args: new Tt(0, { colors: n }).write(e).toString(),
      };
    }
    function Pn({
      args: e,
      errors: t,
      errorFormat: n,
      callsite: r,
      originalMethod: i,
      clientVersion: a,
      globalOmit: o,
    }) {
      let s = It(e);
      for (let e of t) mn(e, s, o);
      let { message: c, args: l } = xn(s, n);
      throw new te(
        dn({
          message: c,
          callsite: r,
          originalMethod: i,
          showColors: n === 'pretty',
          callArguments: l,
        }),
        { clientVersion: a },
      );
    }
    var Ce = class {
      constructor() {
        this._map = /* @__PURE__ */ new Map();
      }
      get(e) {
        return this._map.get(e)?.value;
      }
      set(e, t) {
        this._map.set(e, { value: t });
      }
      getOrCreate(e, t) {
        let n = this._map.get(e);
        if (n) return n.value;
        let r = t();
        return (this.set(e, r), r);
      }
    };
    function mr(e) {
      let t;
      return {
        get() {
          return ((t ||= { value: e() }), t.value);
        },
      };
    }
    function Se(e) {
      return e.replace(/^./, (e) => e.toLowerCase());
    }
    function ma(e, t, n) {
      let r = Se(n);
      return !t.result || !(t.result.$allModels || t.result[r])
        ? e
        : Ed({
            ...e,
            ...da(t.name, e, t.result.$allModels),
            ...da(t.name, e, t.result[r]),
          });
    }
    function Ed(e) {
      let t = new Ce(),
        n = (r, i) =>
          t.getOrCreate(r, () =>
            i.has(r) ? [r] : (i.add(r), e[r] ? e[r].needs.flatMap((e) => n(e, i)) : [r]),
          );
      return yt(e, (e) => ({
        ...e,
        needs: n(e.name, /* @__PURE__ */ new Set()),
      }));
    }
    function da(e, t, n) {
      return n
        ? yt(n, ({ needs: e, compute: n }, r) => ({
            name: r,
            needs: e ? Object.keys(e).filter((t) => e[t]) : [],
            compute: wd(t, r, n),
          }))
        : {};
    }
    function wd(e, t, n) {
      let r = e?.[t]?.compute;
      return r
        ? (e) =>
            n({
              ...e,
              [t]: r(e),
            })
        : n;
    }
    function fa(e, t) {
      if (!t) return e;
      let n = { ...e };
      for (let r of Object.values(t)) if (e[r.name]) for (let e of r.needs) n[e] = !0;
      return n;
    }
    function ga(e, t) {
      if (!t) return e;
      let n = { ...e };
      for (let r of Object.values(t)) if (!e[r.name]) for (let e of r.needs) delete n[e];
      return n;
    }
    var vn = class {
        constructor(e, t) {
          ((this.extension = e),
            (this.previous = t),
            (this.computedFieldsCache = new Ce()),
            (this.modelExtensionsCache = new Ce()),
            (this.queryCallbacksCache = new Ce()),
            (this.clientExtensions = mr(() =>
              this.extension.client
                ? {
                    ...this.previous?.getAllClientExtensions(),
                    ...this.extension.client,
                  }
                : this.previous?.getAllClientExtensions(),
            )),
            (this.batchCallbacks = mr(() => {
              let e = this.previous?.getAllBatchQueryCallbacks() ?? [],
                t = this.extension.query?.$__internalBatch;
              return t ? e.concat(t) : e;
            })));
        }
        getAllComputedFields(e) {
          return this.computedFieldsCache.getOrCreate(e, () =>
            ma(this.previous?.getAllComputedFields(e), this.extension, e),
          );
        }
        getAllClientExtensions() {
          return this.clientExtensions.get();
        }
        getAllModelExtensions(e) {
          return this.modelExtensionsCache.getOrCreate(e, () => {
            let t = Se(e);
            return !this.extension.model ||
              !(this.extension.model[t] || this.extension.model.$allModels)
              ? this.previous?.getAllModelExtensions(e)
              : {
                  ...this.previous?.getAllModelExtensions(e),
                  ...this.extension.model.$allModels,
                  ...this.extension.model[t],
                };
          });
        }
        getAllQueryCallbacks(e, t) {
          return this.queryCallbacksCache.getOrCreate(`${e}:${t}`, () => {
            let n = this.previous?.getAllQueryCallbacks(e, t) ?? [],
              r = [],
              i = this.extension.query;
            return !i || !(i[e] || i.$allModels || i[t] || i.$allOperations)
              ? n
              : (i[e] !== void 0 &&
                  (i[e][t] !== void 0 && r.push(i[e][t]),
                  i[e].$allOperations !== void 0 && r.push(i[e].$allOperations)),
                e !== '$none' &&
                  i.$allModels !== void 0 &&
                  (i.$allModels[t] !== void 0 && r.push(i.$allModels[t]),
                  i.$allModels.$allOperations !== void 0 && r.push(i.$allModels.$allOperations)),
                i[t] !== void 0 && r.push(i[t]),
                i.$allOperations !== void 0 && r.push(i.$allOperations),
                n.concat(r));
          });
        }
        getAllBatchQueryCallbacks() {
          return this.batchCallbacks.get();
        }
      },
      Ot = class e {
        constructor(e) {
          this.head = e;
        }
        static empty() {
          return new e();
        }
        static single(t) {
          return new e(new vn(t));
        }
        isEmpty() {
          return this.head === void 0;
        }
        append(t) {
          return new e(new vn(t, this.head));
        }
        getAllComputedFields(e) {
          return this.head?.getAllComputedFields(e);
        }
        getAllClientExtensions() {
          return this.head?.getAllClientExtensions();
        }
        getAllModelExtensions(e) {
          return this.head?.getAllModelExtensions(e);
        }
        getAllQueryCallbacks(e, t) {
          return this.head?.getAllQueryCallbacks(e, t) ?? [];
        }
        getAllBatchQueryCallbacks() {
          return this.head?.getAllBatchQueryCallbacks() ?? [];
        }
      },
      Tn = class {
        constructor(e) {
          this.name = e;
        }
      };
    function ha(e) {
      return e instanceof Tn;
    }
    function ya(e) {
      return new Tn(e);
    }
    var ba = Symbol(),
      fr = class {
        constructor(e) {
          if (e !== ba) throw Error('Skip instance can not be constructed directly');
        }
        ifUndefined(e) {
          return e === void 0 ? Rn : e;
        }
      },
      Rn = new fr(ba);
    function Ae(e) {
      return e instanceof fr;
    }
    var xd = {
        findUnique: 'findUnique',
        findUniqueOrThrow: 'findUniqueOrThrow',
        findFirst: 'findFirst',
        findFirstOrThrow: 'findFirstOrThrow',
        findMany: 'findMany',
        count: 'aggregate',
        create: 'createOne',
        createMany: 'createMany',
        createManyAndReturn: 'createManyAndReturn',
        update: 'updateOne',
        updateMany: 'updateMany',
        updateManyAndReturn: 'updateManyAndReturn',
        upsert: 'upsertOne',
        delete: 'deleteOne',
        deleteMany: 'deleteMany',
        executeRaw: 'executeRaw',
        queryRaw: 'queryRaw',
        aggregate: 'aggregate',
        groupBy: 'groupBy',
        runCommandRaw: 'runCommandRaw',
        findRaw: 'findRaw',
        aggregateRaw: 'aggregateRaw',
      },
      Ea = 'explicitly `undefined` values are not allowed';
    function Cn({
      modelName: e,
      action: t,
      args: n,
      runtimeDataModel: r,
      extensions: i = Ot.empty(),
      callsite: a,
      clientMethod: o,
      errorFormat: s,
      clientVersion: c,
      previewFeatures: l,
      globalOmit: u,
    }) {
      let d = new Ui({
        runtimeDataModel: r,
        modelName: e,
        action: t,
        rootArgs: n,
        callsite: a,
        extensions: i,
        selectionPath: [],
        argumentPath: [],
        originalMethod: o,
        errorFormat: s,
        clientVersion: c,
        previewFeatures: l,
        globalOmit: u,
      });
      return {
        modelName: e,
        action: xd[t],
        query: gr(n, d),
      };
    }
    function gr({ select: e, include: t, ...n } = {}, r) {
      let i = n.omit;
      return (
        delete n.omit,
        {
          arguments: xa(n, r),
          selection: Pd(e, t, i, r),
        }
      );
    }
    function Pd(e, t, n, r) {
      return e
        ? (t
            ? r.throwValidationError({
                kind: 'MutuallyExclusiveFields',
                firstField: 'include',
                secondField: 'select',
                selectionPath: r.getSelectionPath(),
              })
            : n &&
              r.throwValidationError({
                kind: 'MutuallyExclusiveFields',
                firstField: 'omit',
                secondField: 'select',
                selectionPath: r.getSelectionPath(),
              }),
          Cd(e, r))
        : vd(r, t, n);
    }
    function vd(e, t, n) {
      let r = {};
      return (
        e.modelOrType && !e.isRawAction() && ((r.$composites = !0), (r.$scalars = !0)),
        t && Td(r, t, e),
        Rd(r, n, e),
        r
      );
    }
    function Td(e, t, n) {
      for (let [r, i] of Object.entries(t)) {
        if (Ae(i)) continue;
        let t = n.nestSelection(r);
        if ((Gi(i, t), i === !1 || i === void 0)) {
          e[r] = !1;
          continue;
        }
        let a = n.findField(r);
        if (
          (a &&
            a.kind !== 'object' &&
            n.throwValidationError({
              kind: 'IncludeOnScalar',
              selectionPath: n.getSelectionPath().concat(r),
              outputType: n.getOutputTypeDescription(),
            }),
          a)
        ) {
          e[r] = gr(i === !0 ? {} : i, t);
          continue;
        }
        if (i === !0) {
          e[r] = !0;
          continue;
        }
        e[r] = gr(i, t);
      }
    }
    function Rd(e, t, n) {
      let r = n.getComputedFields(),
        i = ga(
          {
            ...n.getGlobalOmit(),
            ...t,
          },
          r,
        );
      for (let [t, a] of Object.entries(i)) {
        if (Ae(a)) continue;
        Gi(a, n.nestSelection(t));
        let i = n.findField(t);
        (r?.[t] && !i) || (e[t] = !a);
      }
    }
    function Cd(e, t) {
      let n = {},
        r = t.getComputedFields(),
        i = fa(e, r);
      for (let [e, a] of Object.entries(i)) {
        if (Ae(a)) continue;
        let i = t.nestSelection(e);
        Gi(a, i);
        let o = t.findField(e);
        if (!(r?.[e] && !o)) {
          if (a === !1 || a === void 0 || Ae(a)) {
            n[e] = !1;
            continue;
          }
          if (a === !0) {
            n[e] = o?.kind !== 'object' || gr({}, i);
            continue;
          }
          n[e] = gr(a, i);
        }
      }
      return n;
    }
    function wa(e, t) {
      if (e === null) return null;
      if (typeof e == 'string' || typeof e == 'number' || typeof e == 'boolean') return e;
      if (typeof e == 'bigint')
        return {
          $type: 'BigInt',
          value: String(e),
        };
      if (Pt(e)) {
        if (un(e))
          return {
            $type: 'DateTime',
            value: e.toISOString(),
          };
        t.throwValidationError({
          kind: 'InvalidArgumentValue',
          selectionPath: t.getSelectionPath(),
          argumentPath: t.getArgumentPath(),
          argument: {
            name: t.getArgumentName(),
            typeNames: ['Date'],
          },
          underlyingError: 'Provided Date object is invalid',
        });
      }
      if (ha(e))
        return {
          $type: 'Param',
          value: e.name,
        };
      if (At(e))
        return {
          $type: 'FieldRef',
          value: {
            _ref: e.name,
            _container: e.modelName,
          },
        };
      if (Array.isArray(e)) return Sd(e, t);
      if (ArrayBuffer.isView(e)) {
        let { buffer: t, byteOffset: n, byteLength: r } = e;
        return {
          $type: 'Bytes',
          value: Buffer.from(t, n, r).toString('base64'),
        };
      }
      if (Ad(e)) return e.values;
      if (vt(e))
        return {
          $type: 'Decimal',
          value: e.toFixed(),
        };
      if (e instanceof $e) {
        if (e !== En.instances[e._getName()]) throw Error('Invalid ObjectEnumValue');
        return {
          $type: 'Enum',
          value: e._getName(),
        };
      }
      if (Id(e)) return e.toJSON();
      if (typeof e == 'object') return xa(e, t);
      t.throwValidationError({
        kind: 'InvalidArgumentValue',
        selectionPath: t.getSelectionPath(),
        argumentPath: t.getArgumentPath(),
        argument: {
          name: t.getArgumentName(),
          typeNames: [],
        },
        underlyingError: `We could not serialize ${Object.prototype.toString.call(e)} value. Serialize the object to JSON or implement a ".toJSON()" method on it`,
      });
    }
    function xa(e, t) {
      if (e.$type)
        return {
          $type: 'Raw',
          value: e,
        };
      let n = {};
      for (let r in e) {
        let i = e[r],
          a = t.nestArgument(r);
        Ae(i) ||
          (i === void 0
            ? t.isPreviewFeatureOn('strictUndefinedChecks') &&
              t.throwValidationError({
                kind: 'InvalidArgumentValue',
                argumentPath: a.getArgumentPath(),
                selectionPath: t.getSelectionPath(),
                argument: {
                  name: t.getArgumentName(),
                  typeNames: [],
                },
                underlyingError: Ea,
              })
            : (n[r] = wa(i, a)));
      }
      return n;
    }
    function Sd(e, t) {
      let n = [];
      for (let r = 0; r < e.length; r++) {
        let i = t.nestArgument(String(r)),
          a = e[r];
        if (a === void 0 || Ae(a)) {
          let e = a === void 0 ? 'undefined' : 'Prisma.skip';
          t.throwValidationError({
            kind: 'InvalidArgumentValue',
            selectionPath: i.getSelectionPath(),
            argumentPath: i.getArgumentPath(),
            argument: {
              name: `${t.getArgumentName()}[${r}]`,
              typeNames: [],
            },
            underlyingError: `Can not use \`${e}\` value within array. Use \`null\` or filter out \`${e}\` values`,
          });
        }
        n.push(wa(a, i));
      }
      return n;
    }
    function Ad(e) {
      return typeof e == 'object' && !!e && e.__prismaRawParameters__ === !0;
    }
    function Id(e) {
      return typeof e == 'object' && !!e && typeof e.toJSON == 'function';
    }
    function Gi(e, t) {
      e === void 0 &&
        t.isPreviewFeatureOn('strictUndefinedChecks') &&
        t.throwValidationError({
          kind: 'InvalidSelectionValue',
          selectionPath: t.getSelectionPath(),
          underlyingError: Ea,
        });
    }
    var Ui = class e {
      constructor(e) {
        ((this.params = e),
          this.params.modelName &&
            (this.modelOrType =
              this.params.runtimeDataModel.models[this.params.modelName] ??
              this.params.runtimeDataModel.types[this.params.modelName]));
      }
      throwValidationError(e) {
        Pn({
          errors: [e],
          originalMethod: this.params.originalMethod,
          args: this.params.rootArgs ?? {},
          callsite: this.params.callsite,
          errorFormat: this.params.errorFormat,
          clientVersion: this.params.clientVersion,
          globalOmit: this.params.globalOmit,
        });
      }
      getSelectionPath() {
        return this.params.selectionPath;
      }
      getArgumentPath() {
        return this.params.argumentPath;
      }
      getArgumentName() {
        return this.params.argumentPath[this.params.argumentPath.length - 1];
      }
      getOutputTypeDescription() {
        if (!(!this.params.modelName || !this.modelOrType))
          return {
            name: this.params.modelName,
            fields: this.modelOrType.fields.map((e) => ({
              name: e.name,
              typeName: 'boolean',
              isRelation: e.kind === 'object',
            })),
          };
      }
      isRawAction() {
        return ['executeRaw', 'queryRaw', 'runCommandRaw', 'findRaw', 'aggregateRaw'].includes(
          this.params.action,
        );
      }
      isPreviewFeatureOn(e) {
        return this.params.previewFeatures.includes(e);
      }
      getComputedFields() {
        if (this.params.modelName)
          return this.params.extensions.getAllComputedFields(this.params.modelName);
      }
      findField(e) {
        return this.modelOrType?.fields.find((t) => t.name === e);
      }
      nestSelection(t) {
        let n = this.findField(t),
          r = n?.kind === 'object' ? n.type : void 0;
        return new e({
          ...this.params,
          modelName: r,
          selectionPath: this.params.selectionPath.concat(t),
        });
      }
      getGlobalOmit() {
        return this.params.modelName && this.shouldApplyGlobalOmit()
          ? (this.params.globalOmit?.[xt(this.params.modelName)] ?? {})
          : {};
      }
      shouldApplyGlobalOmit() {
        switch (this.params.action) {
          case 'findFirst':
          case 'findFirstOrThrow':
          case 'findUniqueOrThrow':
          case 'findMany':
          case 'upsert':
          case 'findUnique':
          case 'createManyAndReturn':
          case 'create':
          case 'update':
          case 'updateManyAndReturn':
          case 'delete':
            return !0;
          case 'executeRaw':
          case 'aggregateRaw':
          case 'runCommandRaw':
          case 'findRaw':
          case 'createMany':
          case 'deleteMany':
          case 'groupBy':
          case 'updateMany':
          case 'count':
          case 'aggregate':
          case 'queryRaw':
            return !1;
          default:
            Fe(this.params.action, 'Unknown action');
        }
      }
      nestArgument(t) {
        return new e({
          ...this.params,
          argumentPath: this.params.argumentPath.concat(t),
        });
      }
    };
    function Pa(e) {
      if (!e._hasPreviewFlag('metrics'))
        throw new te('`metrics` preview feature must be enabled in order to access metrics API', {
          clientVersion: e._clientVersion,
        });
    }
    var kt = class {
      constructor(e) {
        this._client = e;
      }
      prometheus(e) {
        return (
          Pa(this._client),
          this._client._engine.metrics({
            format: 'prometheus',
            ...e,
          })
        );
      }
      json(e) {
        return (
          Pa(this._client),
          this._client._engine.metrics({
            format: 'json',
            ...e,
          })
        );
      }
    };
    function va(e) {
      return {
        models: Qi(e.models),
        enums: Qi(e.enums),
        types: Qi(e.types),
      };
    }
    function Qi(e) {
      let t = {};
      for (let { name: n, ...r } of e) t[n] = r;
      return t;
    }
    function Ta(e, t) {
      let n = mr(() => Od(t));
      Object.defineProperty(e, 'dmmf', { get: () => n.get() });
    }
    function Od(e) {
      return {
        datamodel: {
          models: Ji(e.models),
          enums: Ji(e.enums),
          types: Ji(e.types),
        },
      };
    }
    function Ji(e) {
      return Object.entries(e).map(([e, t]) => ({
        name: e,
        ...t,
      }));
    }
    var Wi = /* @__PURE__ */ new WeakMap(),
      Sn = '$$PrismaTypedSql',
      Hi = class {
        constructor(e, t) {
          (Wi.set(this, {
            sql: e,
            values: t,
          }),
            Object.defineProperty(this, Sn, { value: Sn }));
        }
        get sql() {
          return Wi.get(this).sql;
        }
        get values() {
          return Wi.get(this).values;
        }
      };
    function Ra(e) {
      return (...t) => new Hi(e, t);
    }
    function Ca(e) {
      return e != null && e[Sn] === Sn;
    }
    var iu = _(fi()),
      ou = __require('async_hooks'),
      su = __require('events'),
      au = _(__require('fs')),
      Nr = _(__require('path')),
      ae = class e {
        constructor(t, n) {
          if (t.length - 1 !== n.length)
            throw t.length === 0
              ? /* @__PURE__ */ TypeError('Expected at least 1 string')
              : /* @__PURE__ */ TypeError(
                  `Expected ${t.length} strings to have ${t.length - 1} values`,
                );
          let r = n.reduce((t, n) => t + (n instanceof e ? n.values.length : 1), 0);
          ((this.values = Array(r)), (this.strings = Array(r + 1)), (this.strings[0] = t[0]));
          let i = 0,
            a = 0;
          for (; i < n.length;) {
            let r = n[i++],
              o = t[i];
            if (r instanceof e) {
              this.strings[a] += r.strings[0];
              let e = 0;
              for (; e < r.values.length;)
                ((this.values[a++] = r.values[e++]), (this.strings[a] = r.strings[e]));
              this.strings[a] += o;
            } else ((this.values[a++] = r), (this.strings[a] = o));
          }
        }
        get sql() {
          let e = this.strings.length,
            t = 1,
            n = this.strings[0];
          for (; t < e;) n += `?${this.strings[t++]}`;
          return n;
        }
        get statement() {
          let e = this.strings.length,
            t = 1,
            n = this.strings[0];
          for (; t < e;) n += `:${t}${this.strings[t++]}`;
          return n;
        }
        get text() {
          let e = this.strings.length,
            t = 1,
            n = this.strings[0];
          for (; t < e;) n += `$${t}${this.strings[t++]}`;
          return n;
        }
        inspect() {
          return {
            sql: this.sql,
            statement: this.statement,
            text: this.text,
            values: this.values,
          };
        }
      };
    function Sa(e, t = ',', n = '', r = '') {
      if (e.length === 0)
        throw TypeError(
          'Expected `join([])` to be called with an array of multiple elements, but got an empty array',
        );
      return new ae([n, ...Array(e.length - 1).fill(t), r], e);
    }
    function Ki(e) {
      return new ae([e], []);
    }
    var Aa = Ki('');
    function Yi(e, ...t) {
      return new ae(e, t);
    }
    function hr(e) {
      return {
        getKeys() {
          return Object.keys(e);
        },
        getPropertyValue(t) {
          return e[t];
        },
      };
    }
    function ie(e, t) {
      return {
        getKeys() {
          return [e];
        },
        getPropertyValue() {
          return t();
        },
      };
    }
    function ot(e) {
      let t = new Ce();
      return {
        getKeys() {
          return e.getKeys();
        },
        getPropertyValue(n) {
          return t.getOrCreate(n, () => e.getPropertyValue(n));
        },
        getPropertyDescriptor(t) {
          return e.getPropertyDescriptor?.(t);
        },
      };
    }
    var An = {
      enumerable: !0,
      configurable: !0,
      writable: !0,
    };
    function In(e) {
      let t = new Set(e);
      return {
        getPrototypeOf: () => Object.prototype,
        getOwnPropertyDescriptor: () => An,
        has: (e, n) => t.has(n),
        set: (e, n, r) => t.add(n) && Reflect.set(e, n, r),
        ownKeys: () => [...t],
      };
    }
    var Ia = Symbol.for('nodejs.util.inspect.custom');
    function ye(e, t) {
      let n = kd(t),
        r = /* @__PURE__ */ new Set(),
        i = new Proxy(e, {
          get(e, t) {
            if (r.has(t)) return e[t];
            let i = n.get(t);
            return i ? i.getPropertyValue(t) : e[t];
          },
          has(e, t) {
            if (r.has(t)) return !0;
            let i = n.get(t);
            return i ? (i.has?.(t) ?? !0) : Reflect.has(e, t);
          },
          ownKeys(e) {
            let t = Oa(Reflect.ownKeys(e), n),
              i = Oa(Array.from(n.keys()), n);
            return [.../* @__PURE__ */ new Set([...t, ...i, ...r])];
          },
          set(e, t, i) {
            return (
              n.get(t)?.getPropertyDescriptor?.(t)?.writable !== !1 &&
              (r.add(t), Reflect.set(e, t, i))
            );
          },
          getOwnPropertyDescriptor(e, t) {
            let r = Reflect.getOwnPropertyDescriptor(e, t);
            if (r && !r.configurable) return r;
            let i = n.get(t);
            return i
              ? i.getPropertyDescriptor
                ? {
                    ...An,
                    ...i?.getPropertyDescriptor(t),
                  }
                : An
              : r;
          },
          defineProperty(e, t, n) {
            return (r.add(t), Reflect.defineProperty(e, t, n));
          },
          getPrototypeOf: () => Object.prototype,
        });
      return (
        (i[Ia] = function () {
          let e = { ...this };
          return (delete e[Ia], e);
        }),
        i
      );
    }
    function kd(e) {
      let t = /* @__PURE__ */ new Map();
      for (let n of e) {
        let e = n.getKeys();
        for (let r of e) t.set(r, n);
      }
      return t;
    }
    function Oa(e, t) {
      return e.filter((e) => t.get(e)?.has?.(e) ?? !0);
    }
    function _t(e) {
      return {
        getKeys() {
          return e;
        },
        has() {
          return !1;
        },
        getPropertyValue() {},
      };
    }
    function Dt(e, t) {
      return {
        batch: e,
        transaction: t?.kind === 'batch' ? { isolationLevel: t.options.isolationLevel } : void 0,
      };
    }
    function ka(e) {
      if (e === void 0) return '';
      let t = It(e);
      return new Tt(0, { colors: hn }).write(t).toString();
    }
    var _d = 'P2037';
    function Nt({ error: e, user_facing_error: t }, n, r) {
      return t.error_code
        ? new ee(Dd(t, r), {
            code: t.error_code,
            clientVersion: n,
            meta: t.meta,
            batchRequestIdx: t.batch_request_idx,
          })
        : new B(e, {
            clientVersion: n,
            batchRequestIdx: t.batch_request_idx,
          });
    }
    function Dd(e, t) {
      let n = e.message;
      return (
        (t === 'postgresql' || t === 'postgres' || t === 'mysql') &&
          e.error_code === _d &&
          (n +=
            '\nPrisma Accelerate has built-in connection pooling to prevent such errors: https://pris.ly/client/error-accelerate'),
        n
      );
    }
    var yr = '<unknown>';
    function _a(e) {
      return e.split('\n').reduce(function (e, t) {
        var n = Fd(t) || $d(t) || jd(t) || Qd(t) || Ud(t);
        return (n && e.push(n), e);
      }, []);
    }
    var Nd =
        /^\s*at (.*?) ?\(((?:file|https?|blob|chrome-extension|native|eval|webpack|<anonymous>|\/|[a-z]:\\|\\\\).*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Ld = /\((\S*)(?::(\d+))(?::(\d+))\)/;
    function Fd(e) {
      var t = Nd.exec(e);
      if (!t) return null;
      var n = t[2] && t[2].indexOf('native') === 0,
        r = t[2] && t[2].indexOf('eval') === 0,
        i = Ld.exec(t[2]);
      return (
        r && i != null && ((t[2] = i[1]), (t[3] = i[2]), (t[4] = i[3])),
        {
          file: n ? null : t[2],
          methodName: t[1] || yr,
          arguments: n ? [t[2]] : [],
          lineNumber: t[3] ? +t[3] : null,
          column: t[4] ? +t[4] : null,
        }
      );
    }
    var Md =
      /^\s*at (?:((?:\[object object\])?.+) )?\(?((?:file|ms-appx|https?|webpack|blob):.*?):(\d+)(?::(\d+))?\)?\s*$/i;
    function $d(e) {
      var t = Md.exec(e);
      return t
        ? {
            file: t[2],
            methodName: t[1] || yr,
            arguments: [],
            lineNumber: +t[3],
            column: t[4] ? +t[4] : null,
          }
        : null;
    }
    var qd =
        /^\s*(.*?)(?:\((.*?)\))?(?:^|@)((?:file|https?|blob|chrome|webpack|resource|\[native).*?|[^@]*bundle)(?::(\d+))?(?::(\d+))?\s*$/i,
      Vd = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i;
    function jd(e) {
      var t = qd.exec(e);
      if (!t) return null;
      var n = t[3] && t[3].indexOf(' > eval') > -1,
        r = Vd.exec(t[3]);
      return (
        n && r != null && ((t[3] = r[1]), (t[4] = r[2]), (t[5] = null)),
        {
          file: t[3],
          methodName: t[1] || yr,
          arguments: t[2] ? t[2].split(',') : [],
          lineNumber: t[4] ? +t[4] : null,
          column: t[5] ? +t[5] : null,
        }
      );
    }
    var Bd = /^\s*(?:([^@]*)(?:\((.*?)\))?@)?(\S.*?):(\d+)(?::(\d+))?\s*$/i;
    function Ud(e) {
      var t = Bd.exec(e);
      return t
        ? {
            file: t[3],
            methodName: t[1] || yr,
            arguments: [],
            lineNumber: +t[4],
            column: t[5] ? +t[5] : null,
          }
        : null;
    }
    var Gd =
      /^\s*at (?:((?:\[object object\])?[^\\/]+(?: \[as \S+\])?) )?\(?(.*?):(\d+)(?::(\d+))?\)?\s*$/i;
    function Qd(e) {
      var t = Gd.exec(e);
      return t
        ? {
            file: t[2],
            methodName: t[1] || yr,
            arguments: [],
            lineNumber: +t[3],
            column: t[4] ? +t[4] : null,
          }
        : null;
    }
    var zi = class {
        getLocation() {
          return null;
        }
      },
      Zi = class {
        constructor() {
          this._error = /* @__PURE__ */ Error();
        }
        getLocation() {
          let e = this._error.stack;
          if (!e) return null;
          let t = _a(e).find((e) => {
            if (!e.file) return !1;
            let t = Ri(e.file);
            return (
              t !== '<anonymous>' &&
              !t.includes('@prisma') &&
              !t.includes('/packages/client/src/runtime/') &&
              !t.endsWith('/runtime/binary.js') &&
              !t.endsWith('/runtime/library.js') &&
              !t.endsWith('/runtime/edge.js') &&
              !t.endsWith('/runtime/edge-esm.js') &&
              !t.startsWith('internal/') &&
              !e.methodName.includes('new ') &&
              !e.methodName.includes('getCallSite') &&
              !e.methodName.includes('Proxy.') &&
              e.methodName.split('.').length < 4
            );
          });
          return !t || !t.file
            ? null
            : {
                fileName: t.file,
                lineNumber: t.lineNumber,
                columnNumber: t.column,
              };
        }
      };
    function Ze(e) {
      return e === 'minimal'
        ? typeof $EnabledCallSite == 'function' && e !== 'minimal'
          ? new $EnabledCallSite()
          : new zi()
        : new Zi();
    }
    var Da = {
      _avg: !0,
      _count: !0,
      _sum: !0,
      _min: !0,
      _max: !0,
    };
    function Lt(e = {}) {
      let t = Wd(e);
      return Object.entries(t).reduce(
        (e, [t, n]) => (Da[t] === void 0 ? (e[t] = n) : (e.select[t] = { select: n }), e),
        { select: {} },
      );
    }
    function Wd(e = {}) {
      return typeof e._count == 'boolean'
        ? {
            ...e,
            _count: { _all: e._count },
          }
        : e;
    }
    function On(e = {}) {
      return (t) => (typeof e._count == 'boolean' && (t._count = t._count._all), t);
    }
    function Na(e, t) {
      return t({
        action: 'aggregate',
        unpacker: On(e),
        argsMapper: Lt,
      })(e);
    }
    function Hd(e = {}) {
      let { select: t, ...n } = e;
      return Lt(
        typeof t == 'object'
          ? {
              ...n,
              _count: t,
            }
          : {
              ...n,
              _count: { _all: !0 },
            },
      );
    }
    function Kd(e = {}) {
      return typeof e.select == 'object' ? (t) => On(e)(t)._count : (t) => On(e)(t)._count._all;
    }
    function La(e, t) {
      return t({
        action: 'count',
        unpacker: Kd(e),
        argsMapper: Hd,
      })(e);
    }
    function Yd(e = {}) {
      let t = Lt(e);
      if (Array.isArray(t.by)) for (let e of t.by) typeof e == 'string' && (t.select[e] = !0);
      else typeof t.by == 'string' && (t.select[t.by] = !0);
      return t;
    }
    function zd(e = {}) {
      return (t) => (
        typeof e?._count == 'boolean' &&
          t.forEach((e) => {
            e._count = e._count._all;
          }),
        t
      );
    }
    function Fa(e, t) {
      return t({
        action: 'groupBy',
        unpacker: zd(e),
        argsMapper: Yd,
      })(e);
    }
    function Ma(e, t, n) {
      if (t === 'aggregate') return (e) => Na(e, n);
      if (t === 'count') return (e) => La(e, n);
      if (t === 'groupBy') return (e) => Fa(e, n);
    }
    function $a(e, t) {
      let n = _i(
        t.fields.filter((e) => !e.relationName),
        (e) => e.name,
      );
      return new Proxy(
        {},
        {
          get(t, r) {
            if (r in t || typeof r == 'symbol') return t[r];
            let i = n[r];
            if (i) return new lr(e, r, i.type, i.isList, i.kind === 'enum');
          },
          ...In(Object.keys(n)),
        },
      );
    }
    var qa = (e) => (Array.isArray(e) ? e : e.split('.')),
      Xi = (e, t) => qa(t).reduce((e, t) => e && e[t], e),
      Va = (e, t, n) =>
        qa(t).reduceRight((t, n, r, i) => Object.assign({}, Xi(e, i.slice(0, r)), { [n]: t }), n);
    function Zd(e, t) {
      return e === void 0 || t === void 0 ? [] : [...t, 'select', e];
    }
    function Xd(e, t, n) {
      return t === void 0 ? (e ?? {}) : Va(t, n, e || !0);
    }
    function eo(e, t, n, r, i, a) {
      let o = e._runtimeDataModel.models[t].fields.reduce(
        (e, t) => ({
          ...e,
          [t.name]: t,
        }),
        {},
      );
      return (s) => {
        let c = Ze(e._errorFormat),
          l = Zd(r, i),
          u = Xd(s, a, l),
          d = n({
            dataPath: l,
            callsite: c,
          })(u),
          f = em(e, t);
        return new Proxy(d, {
          get(t, r) {
            if (!f.includes(r)) return t[r];
            let i = [o[r].type, n, r],
              a = [l, u];
            return eo(e, ...i, ...a);
          },
          ...In([...f, ...Object.getOwnPropertyNames(d)]),
        });
      };
    }
    function em(e, t) {
      return e._runtimeDataModel.models[t].fields
        .filter((e) => e.kind === 'object')
        .map((e) => e.name);
    }
    var tm = [
        'findUnique',
        'findUniqueOrThrow',
        'findFirst',
        'findFirstOrThrow',
        'create',
        'update',
        'upsert',
        'delete',
      ],
      rm = ['aggregate', 'count', 'groupBy'];
    function to(e, t) {
      let n = e._extensions.getAllModelExtensions(t) ?? {};
      return ye({}, [
        nm(e, t),
        om(e, t),
        hr(n),
        ie('name', () => t),
        ie('$name', () => t),
        ie('$parent', () => e._appliedParent),
      ]);
    }
    function nm(e, t) {
      let n = Se(t),
        r = Object.keys(Xt.ModelAction).concat('count');
      return {
        getKeys() {
          return r;
        },
        getPropertyValue(r) {
          let i = r,
            a = (a) => (o) => {
              let s = Ze(e._errorFormat);
              return e._createPrismaPromise(
                (c) => {
                  let l = {
                    args: o,
                    dataPath: [],
                    action: i,
                    model: t,
                    clientMethod: `${n}.${r}`,
                    jsModelName: n,
                    transaction: c,
                    callsite: s,
                  };
                  return e._request({
                    ...l,
                    ...a,
                  });
                },
                {
                  action: i,
                  args: o,
                  model: t,
                },
              );
            };
          return tm.includes(i) ? eo(e, t, a) : im(r) ? Ma(e, r, a) : a({});
        },
      };
    }
    function im(e) {
      return rm.includes(e);
    }
    function om(e, t) {
      return ot(
        ie('fields', () => {
          let n = e._runtimeDataModel.models[t];
          return $a(t, n);
        }),
      );
    }
    function ja(e) {
      return e.replace(/^./, (e) => e.toUpperCase());
    }
    var ro = Symbol();
    function br(e) {
      let t = [sm(e), am(e), ie(ro, () => e), ie('$parent', () => e._appliedParent)],
        n = e._extensions.getAllClientExtensions();
      return (n && t.push(hr(n)), ye(e, t));
    }
    function sm(e) {
      let t = Object.getPrototypeOf(e._originalClient),
        n = [...new Set(Object.getOwnPropertyNames(t))];
      return {
        getKeys() {
          return n;
        },
        getPropertyValue(t) {
          return e[t];
        },
      };
    }
    function am(e) {
      let t = Object.keys(e._runtimeDataModel.models),
        n = t.map(Se),
        r = [...new Set(t.concat(n))];
      return ot({
        getKeys() {
          return r;
        },
        getPropertyValue(t) {
          let n = ja(t);
          if (e._runtimeDataModel.models[n] !== void 0) return to(e, n);
          if (e._runtimeDataModel.models[t] !== void 0) return to(e, t);
        },
        getPropertyDescriptor(e) {
          if (!n.includes(e)) return { enumerable: !1 };
        },
      });
    }
    function Ba(e) {
      return e[ro] ? e[ro] : e;
    }
    function Ua(e) {
      if (typeof e == 'function') return e(this);
      if (e.client?.__AccelerateEngine) {
        let t = e.client.__AccelerateEngine;
        this._originalClient._engine = new t(this._originalClient._accelerateEngineConfig);
      }
      return br(
        Object.create(this._originalClient, {
          _extensions: { value: this._extensions.append(e) },
          _appliedParent: {
            value: this,
            configurable: !0,
          },
          $use: { value: void 0 },
          $on: { value: void 0 },
        }),
      );
    }
    function Ga({ result: e, modelName: t, select: n, omit: r, extensions: i }) {
      let a = i.getAllComputedFields(t);
      if (!a) return e;
      let o = [],
        s = [];
      for (let t of Object.values(a)) {
        if (r) {
          if (r[t.name]) continue;
          let e = t.needs.filter((e) => r[e]);
          e.length > 0 && s.push(_t(e));
        } else if (n) {
          if (!n[t.name]) continue;
          let e = t.needs.filter((e) => !n[e]);
          e.length > 0 && s.push(_t(e));
        }
        lm(e, t.needs) && o.push(um(t, ye(e, o)));
      }
      return o.length > 0 || s.length > 0 ? ye(e, [...o, ...s]) : e;
    }
    function lm(e, t) {
      return t.every((t) => ki(e, t));
    }
    function um(e, t) {
      return ot(ie(e.name, () => e.compute(t)));
    }
    function kn({ visitor: e, result: t, args: n, runtimeDataModel: r, modelName: i }) {
      if (Array.isArray(t)) {
        for (let a = 0; a < t.length; a++)
          t[a] = kn({
            result: t[a],
            args: n,
            modelName: i,
            runtimeDataModel: r,
            visitor: e,
          });
        return t;
      }
      let a = e(t, i, n) ?? t;
      return (
        n.include &&
          Qa({
            includeOrSelect: n.include,
            result: a,
            parentModelName: i,
            runtimeDataModel: r,
            visitor: e,
          }),
        n.select &&
          Qa({
            includeOrSelect: n.select,
            result: a,
            parentModelName: i,
            runtimeDataModel: r,
            visitor: e,
          }),
        a
      );
    }
    function Qa({
      includeOrSelect: e,
      result: t,
      parentModelName: n,
      runtimeDataModel: r,
      visitor: i,
    }) {
      for (let [a, o] of Object.entries(e)) {
        if (!o || t[a] == null || Ae(o)) continue;
        let e = r.models[n].fields.find((e) => e.name === a);
        if (!e || e.kind !== 'object' || !e.relationName) continue;
        let s = typeof o == 'object' ? o : {};
        t[a] = kn({
          visitor: i,
          result: t[a],
          args: s,
          modelName: e.type,
          runtimeDataModel: r,
        });
      }
    }
    function Ja({
      result: e,
      modelName: t,
      args: n,
      extensions: r,
      runtimeDataModel: i,
      globalOmit: a,
    }) {
      return r.isEmpty() || typeof e != 'object' || !e || !i.models[t]
        ? e
        : kn({
            result: e,
            args: n ?? {},
            modelName: t,
            runtimeDataModel: i,
            visitor: (e, t, n) => {
              let i = Se(t);
              return Ga({
                result: e,
                modelName: i,
                select: n.select,
                omit: n.select
                  ? void 0
                  : {
                      ...a?.[i],
                      ...n.omit,
                    },
                extensions: r,
              });
            },
          });
    }
    function Wa(e) {
      if (e instanceof ae) return cm(e);
      if (Array.isArray(e)) {
        let t = [e[0]];
        for (let n = 1; n < e.length; n++) t[n] = Er(e[n]);
        return t;
      }
      let t = {};
      for (let n in e) t[n] = Er(e[n]);
      return t;
    }
    function cm(e) {
      return new ae(e.strings, e.values);
    }
    function Er(e) {
      if (typeof e != 'object' || !e || e instanceof $e || At(e)) return e;
      if (vt(e)) return new Te(e.toFixed());
      if (Pt(e)) return /* @__PURE__ */ new Date(+e);
      if (ArrayBuffer.isView(e)) return e.slice(0);
      if (Array.isArray(e)) {
        let t = e.length,
          n;
        for (n = Array(t); t--;) n[t] = Er(e[t]);
        return n;
      }
      if (typeof e == 'object') {
        let t = {};
        for (let n in e)
          n === '__proto__'
            ? Object.defineProperty(t, n, {
                value: Er(e[n]),
                configurable: !0,
                enumerable: !0,
                writable: !0,
              })
            : (t[n] = Er(e[n]));
        return t;
      }
      Fe(e, 'Unknown value');
    }
    function Ka(e, t, n, r = 0) {
      return e._createPrismaPromise((i) => {
        let a = t.customDataProxyFetch;
        return (
          'transaction' in t &&
            i !== void 0 &&
            (t.transaction?.kind === 'batch' && t.transaction.lock.then(), (t.transaction = i)),
          r === n.length
            ? e._executeRequest(t)
            : n[r]({
                model: t.model,
                operation: t.model ? t.action : t.clientMethod,
                args: Wa(t.args ?? {}),
                __internalParams: t,
                query: (i, o = t) => {
                  let s = o.customDataProxyFetch;
                  return ((o.customDataProxyFetch = Xa(a, s)), (o.args = i), Ka(e, o, n, r + 1));
                },
              })
        );
      });
    }
    function Ya(e, t) {
      let { jsModelName: n, action: r, clientMethod: i } = t,
        a = n ? r : i;
      return e._extensions.isEmpty()
        ? e._executeRequest(t)
        : Ka(e, t, e._extensions.getAllQueryCallbacks(n ?? '$none', a));
    }
    function za(e) {
      return (t) => {
        let n = { requests: t },
          r = t[0].extensions.getAllBatchQueryCallbacks();
        return r.length ? Za(n, r, 0, e) : e(n);
      };
    }
    function Za(e, t, n, r) {
      if (n === t.length) return r(e);
      let i = e.customDataProxyFetch,
        a = e.requests[0].transaction;
      return t[n]({
        args: {
          queries: e.requests.map((e) => ({
            model: e.modelName,
            operation: e.action,
            args: e.args,
          })),
          transaction: a
            ? { isolationLevel: a.kind === 'batch' ? a.isolationLevel : void 0 }
            : void 0,
        },
        __internalParams: e,
        query(a, o = e) {
          let s = o.customDataProxyFetch;
          return ((o.customDataProxyFetch = Xa(i, s)), Za(o, t, n + 1, r));
        },
      });
    }
    var Ha = (e) => e;
    function Xa(e = Ha, t = Ha) {
      return (n) => e(t(n));
    }
    var el = F('prisma:client'),
      tl = {
        Vercel: 'vercel',
        'Netlify CI': 'netlify',
      };
    function rl({ postinstall: e, ciName: t, clientVersion: n }) {
      if (
        (el('checkPlatformCaching:postinstall', e),
        el('checkPlatformCaching:ciName', t),
        e === !0 && t && t in tl)
      ) {
        let e = `Prisma has detected that this project was built on ${t}, which caches dependencies. This leads to an outdated Prisma Client because Prisma's auto-generation isn't triggered. To fix this, make sure to run the \`prisma generate\` command during the build process.

Learn how: https://pris.ly/d/${tl[t]}-build`;
        throw (console.error(e), new T(e, n));
      }
    }
    function nl(e, t) {
      return e
        ? e.datasources
          ? e.datasources
          : e.datasourceUrl
            ? { [t[0]]: { url: e.datasourceUrl } }
            : {}
        : {};
    }
    var pm = 'Cloudflare-Workers',
      dm = 'node';
    function il() {
      return typeof Netlify == 'object'
        ? 'netlify'
        : typeof EdgeRuntime == 'string'
          ? 'edge-light'
          : globalThis.navigator?.userAgent === pm
            ? 'workerd'
            : globalThis.Deno
              ? 'deno'
              : globalThis.__lagon__
                ? 'lagon'
                : globalThis.process?.release?.name === dm
                  ? 'node'
                  : globalThis.Bun
                    ? 'bun'
                    : globalThis.fastly
                      ? 'fastly'
                      : 'unknown';
    }
    var mm = {
      node: 'Node.js',
      workerd: 'Cloudflare Workers',
      deno: 'Deno and Deno Deploy',
      netlify: 'Netlify Edge Functions',
      'edge-light':
        'Edge Runtime (Vercel Edge Functions, Vercel Edge Middleware, Next.js (Pages Router) Edge API Routes, Next.js (App Router) Edge Route Handlers or Next.js Middleware)',
    };
    function _n() {
      let e = il();
      return {
        id: e,
        prettyName: mm[e] || e,
        isEdge: ['workerd', 'deno', 'netlify', 'edge-light'].includes(e),
      };
    }
    var ul = _(__require('fs')),
      wr = _(__require('path'));
    function Dn(e) {
      let { runtimeBinaryTarget: t } = e;
      return `Add "${t}" to \`binaryTargets\` in the "schema.prisma" file and run \`prisma generate\` after saving it:

${fm(e)}`;
    }
    function fm(e) {
      let { generator: t, generatorBinaryTargets: n, runtimeBinaryTarget: r } = e,
        i = {
          fromEnvVar: null,
          value: r,
        },
        a = [...n, i];
      return Ai({
        ...t,
        binaryTargets: a,
      });
    }
    function Xe(e) {
      let { runtimeBinaryTarget: t } = e;
      return `Prisma Client could not locate the Query Engine for runtime "${t}".`;
    }
    function et(e) {
      let { searchedLocations: t } = e;
      return `The following locations have been searched:
${[...new Set(t)].map((e) => `  ${e}`).join('\n')}`;
    }
    function ol(e) {
      let { runtimeBinaryTarget: t } = e;
      return `${Xe(e)}

This happened because \`binaryTargets\` have been pinned, but the actual deployment also required "${t}".
${Dn(e)}

${et(e)}`;
    }
    function Nn(e) {
      return `We would appreciate if you could take the time to share some information with us.
Please help us by answering a few questions: https://pris.ly/${e}`;
    }
    function Ln(e) {
      let { errorStack: t } = e;
      return t?.match(/\/\.next|\/next@|\/next\//)
        ? '\n\nWe detected that you are using Next.js, learn how to fix this: https://pris.ly/d/engine-not-found-nextjs.'
        : '';
    }
    function sl(e) {
      let { queryEngineName: t } = e;
      return `${Xe(e)}${Ln(e)}

This is likely caused by a bundler that has not copied "${t}" next to the resulting bundle.
Ensure that "${t}" has been copied next to the bundle or in "${e.expectedLocation}".

${Nn('engine-not-found-bundler-investigation')}

${et(e)}`;
    }
    function al(e) {
      let { runtimeBinaryTarget: t, generatorBinaryTargets: n } = e,
        r = n.find((e) => e.native);
      return `${Xe(e)}

This happened because Prisma Client was generated for "${r?.value ?? 'unknown'}", but the actual deployment required "${t}".
${Dn(e)}

${et(e)}`;
    }
    function ll(e) {
      let { queryEngineName: t } = e;
      return `${Xe(e)}${Ln(e)}

This is likely caused by tooling that has not copied "${t}" to the deployment folder.
Ensure that you ran \`prisma generate\` and that "${t}" has been copied to "${e.expectedLocation}".

${Nn('engine-not-found-tooling-investigation')}

${et(e)}`;
    }
    var gm = F('prisma:client:engines:resolveEnginePath'),
      hm = () => /* @__PURE__ */ RegExp('runtime[\\\\/]library\\.m?js$');
    async function cl(e, t) {
      let n =
        {
          binary: process.env.PRISMA_QUERY_ENGINE_BINARY,
          library: process.env.PRISMA_QUERY_ENGINE_LIBRARY,
        }[e] ?? t.prismaPath;
      if (n !== void 0) return n;
      let { enginePath: r, searchedLocations: i } = await ym(e, t);
      if ((gm('enginePath', r), r !== void 0 && e === 'binary' && yi(r), r !== void 0))
        return (t.prismaPath = r);
      let a = await nt(),
        o = t.generator?.binaryTargets ?? [],
        s = o.some((e) => e.native),
        c = !o.some((e) => e.value === a),
        l = __filename.match(hm()) === null,
        u = {
          searchedLocations: i,
          generatorBinaryTargets: o,
          generator: t.generator,
          runtimeBinaryTarget: a,
          queryEngineName: pl(e, a),
          expectedLocation: wr.default.relative(process.cwd(), t.dirname),
          errorStack: /* @__PURE__ */ Error().stack,
        },
        d;
      throw ((d = s && c ? al(u) : c ? ol(u) : l ? sl(u) : ll(u)), new T(d, t.clientVersion));
    }
    async function ym(engineType, config) {
      let binaryTarget = await nt(),
        searchedLocations = [],
        dirname = eval('__dirname'),
        searchLocations = [
          config.dirname,
          wr.default.resolve(dirname, '..'),
          config.generator?.output?.value ?? dirname,
          wr.default.resolve(dirname, '../../../.prisma/client'),
          '/tmp/prisma-engines',
          config.cwd,
        ];
      __filename.includes('resolveEnginePath') && searchLocations.push(ss());
      for (let e of searchLocations) {
        let t = pl(engineType, binaryTarget),
          n = wr.default.join(e, t);
        if ((searchedLocations.push(e), ul.default.existsSync(n)))
          return {
            enginePath: n,
            searchedLocations,
          };
      }
      return {
        enginePath: void 0,
        searchedLocations,
      };
    }
    function pl(e, t) {
      return e === 'library' ? qr(t, 'fs') : `query-engine-${t}${t === 'windows' ? '.exe' : ''}`;
    }
    var no = _(Oi());
    function dl(e) {
      return e
        ? e.replace(/".*"/g, '"X"').replace(/[\s:\[]([+-]?([0-9]*[.])?[0-9]+)/g, (e) => `${e[0]}5`)
        : '';
    }
    function ml(e) {
      return e
        .split('\n')
        .map((e) =>
          e
            .replace(
              /^\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z)\s*/,
              '',
            )
            .replace(/\+\d+\s*ms$/, ''),
        )
        .join('\n');
    }
    var fl = _(As());
    function gl({
      title: e,
      user: t = 'prisma',
      repo: n = 'prisma',
      template: r = 'bug_report.yml',
      body: i,
    }) {
      return (0, fl.default)({
        user: t,
        repo: n,
        template: r,
        title: e,
        body: i,
      });
    }
    function hl({
      version: e,
      binaryTarget: t,
      title: n,
      description: r,
      engineVersion: i,
      database: a,
      query: o,
    }) {
      let s = Lo(6e3 - (o?.length ?? 0)),
        c = ml((0, no.default)(s)),
        l = r
          ? `# Description
\`\`\`
${r}
\`\`\``
          : '';
      return `${n}

This is a non-recoverable error which probably happens when the Prisma Query Engine has a panic.

${X(
  gl({
    title: n,
    body: (0, no.default)(`Hi Prisma Team! My Prisma Client just crashed. This is the report:
## Versions

| Name            | Version            |
|-----------------|--------------------|
| Node            | ${process.version?.padEnd(19)}| 
| OS              | ${t?.padEnd(19)}|
| Prisma Client   | ${e?.padEnd(19)}|
| Query Engine    | ${i?.padEnd(19)}|
| Database        | ${a?.padEnd(19)}|

${l}

## Logs
\`\`\`
${c}
\`\`\`

## Client Snippet
\`\`\`ts
// PLEASE FILL YOUR CODE SNIPPET HERE
\`\`\`

## Schema
\`\`\`prisma
// PLEASE ADD YOUR SCHEMA HERE IF POSSIBLE
\`\`\`

## Prisma Engine Query
\`\`\`
${o ? dl(o) : ''}
\`\`\`
`),
  }),
)}

If you want the Prisma team to look into it, please open the link above \u{1F64F}
To increase the chance of success, please post your schema and a snippet of
how you used Prisma Client in the issue. 
`;
    }
    function Ft({ inlineDatasources: e, overrideDatasources: t, env: n, clientVersion: r }) {
      let i,
        a = Object.keys(e)[0],
        o = e[a]?.url,
        s = t[a]?.url;
      if (
        (a === void 0
          ? (i = void 0)
          : s
            ? (i = s)
            : o?.value
              ? (i = o.value)
              : o?.fromEnvVar && (i = n[o.fromEnvVar]),
        o?.fromEnvVar !== void 0 && i === void 0)
      )
        throw new T(`error: Environment variable not found: ${o.fromEnvVar}.`, r);
      if (i === void 0)
        throw new T('error: Missing URL environment variable, value, or override.', r);
      return i;
    }
    var Fn = class extends Error {
        constructor(e, t) {
          (super(e), (this.clientVersion = t.clientVersion), (this.cause = t.cause));
        }
        get [Symbol.toStringTag]() {
          return this.name;
        }
      },
      le = class extends Fn {
        constructor(e, t) {
          (super(e, t), (this.isRetryable = t.isRetryable ?? !0));
        }
      };
    function S(e, t) {
      return {
        ...e,
        isRetryable: t,
      };
    }
    var Mt = class extends le {
      constructor(e) {
        (super('This request must be retried', S(e, !0)),
          (this.name = 'ForcedRetryError'),
          (this.code = 'P5001'));
      }
    };
    w(Mt, 'ForcedRetryError');
    var st = class extends le {
      constructor(e, t) {
        (super(e, S(t, !1)), (this.name = 'InvalidDatasourceError'), (this.code = 'P6001'));
      }
    };
    w(st, 'InvalidDatasourceError');
    var at = class extends le {
      constructor(e, t) {
        (super(e, S(t, !1)), (this.name = 'NotImplementedYetError'), (this.code = 'P5004'));
      }
    };
    w(at, 'NotImplementedYetError');
    var V = class extends le {
        constructor(e, t) {
          (super(e, t), (this.response = t.response));
          let n = this.response.headers.get('prisma-request-id');
          if (n) {
            let e = `(The request id was: ${n})`;
            this.message = this.message + ' ' + e;
          }
        }
      },
      lt = class extends V {
        constructor(e) {
          (super('Schema needs to be uploaded', S(e, !0)),
            (this.name = 'SchemaMissingError'),
            (this.code = 'P5005'));
        }
      };
    w(lt, 'SchemaMissingError');
    var io = 'This request could not be understood by the server',
      xr = class extends V {
        constructor(e, t, n) {
          (super(t || io, S(e, !1)),
            (this.name = 'BadRequestError'),
            (this.code = 'P5000'),
            n && (this.code = n));
        }
      };
    w(xr, 'BadRequestError');
    var Pr = class extends V {
      constructor(e, t) {
        (super('Engine not started: healthcheck timeout', S(e, !0)),
          (this.name = 'HealthcheckTimeoutError'),
          (this.code = 'P5013'),
          (this.logs = t));
      }
    };
    w(Pr, 'HealthcheckTimeoutError');
    var vr = class extends V {
      constructor(e, t, n) {
        (super(t, S(e, !0)),
          (this.name = 'EngineStartupError'),
          (this.code = 'P5014'),
          (this.logs = n));
      }
    };
    w(vr, 'EngineStartupError');
    var Tr = class extends V {
      constructor(e) {
        (super('Engine version is not supported', S(e, !1)),
          (this.name = 'EngineVersionNotSupportedError'),
          (this.code = 'P5012'));
      }
    };
    w(Tr, 'EngineVersionNotSupportedError');
    var oo = 'Request timed out',
      Rr = class extends V {
        constructor(e, t = oo) {
          (super(t, S(e, !1)), (this.name = 'GatewayTimeoutError'), (this.code = 'P5009'));
        }
      };
    w(Rr, 'GatewayTimeoutError');
    var bm = 'Interactive transaction error',
      Cr = class extends V {
        constructor(e, t = bm) {
          (super(t, S(e, !1)), (this.name = 'InteractiveTransactionError'), (this.code = 'P5015'));
        }
      };
    w(Cr, 'InteractiveTransactionError');
    var Em = 'Request parameters are invalid',
      Sr = class extends V {
        constructor(e, t = Em) {
          (super(t, S(e, !1)), (this.name = 'InvalidRequestError'), (this.code = 'P5011'));
        }
      };
    w(Sr, 'InvalidRequestError');
    var so = 'Requested resource does not exist',
      Ar = class extends V {
        constructor(e, t = so) {
          (super(t, S(e, !1)), (this.name = 'NotFoundError'), (this.code = 'P5003'));
        }
      };
    w(Ar, 'NotFoundError');
    var ao = 'Unknown server error',
      $t = class extends V {
        constructor(e, t, n) {
          (super(t || ao, S(e, !0)),
            (this.name = 'ServerError'),
            (this.code = 'P5006'),
            (this.logs = n));
        }
      };
    w($t, 'ServerError');
    var lo = 'Unauthorized, check your connection string',
      Ir = class extends V {
        constructor(e, t = lo) {
          (super(t, S(e, !1)), (this.name = 'UnauthorizedError'), (this.code = 'P5007'));
        }
      };
    w(Ir, 'UnauthorizedError');
    var uo = 'Usage exceeded, retry again later',
      Or = class extends V {
        constructor(e, t = uo) {
          (super(t, S(e, !0)), (this.name = 'UsageExceededError'), (this.code = 'P5008'));
        }
      };
    w(Or, 'UsageExceededError');
    async function wm(e) {
      let t;
      try {
        t = await e.text();
      } catch {
        return { type: 'EmptyError' };
      }
      try {
        let e = JSON.parse(t);
        if (typeof e == 'string')
          switch (e) {
            case 'InternalDataProxyError':
              return {
                type: 'DataProxyError',
                body: e,
              };
            default:
              return {
                type: 'UnknownTextError',
                body: e,
              };
          }
        if (typeof e == 'object' && e) {
          if ('is_panic' in e && 'message' in e && 'error_code' in e)
            return {
              type: 'QueryEngineError',
              body: e,
            };
          if (
            'EngineNotStarted' in e ||
            'InteractiveTransactionMisrouted' in e ||
            'InvalidRequestError' in e
          ) {
            let t = Object.values(e)[0].reason;
            return typeof t == 'string' &&
              !['SchemaMissing', 'EngineVersionNotSupported'].includes(t)
              ? {
                  type: 'UnknownJsonError',
                  body: e,
                }
              : {
                  type: 'DataProxyError',
                  body: e,
                };
          }
        }
        return {
          type: 'UnknownJsonError',
          body: e,
        };
      } catch {
        return t === ''
          ? { type: 'EmptyError' }
          : {
              type: 'UnknownTextError',
              body: t,
            };
      }
    }
    async function kr(e, t) {
      if (e.ok) return;
      let n = {
          clientVersion: t,
          response: e,
        },
        r = await wm(e);
      if (r.type === 'QueryEngineError')
        throw new ee(r.body.message, {
          code: r.body.error_code,
          clientVersion: t,
        });
      if (r.type === 'DataProxyError') {
        if (r.body === 'InternalDataProxyError') throw new $t(n, 'Internal Data Proxy error');
        if ('EngineNotStarted' in r.body) {
          if (r.body.EngineNotStarted.reason === 'SchemaMissing') return new lt(n);
          if (r.body.EngineNotStarted.reason === 'EngineVersionNotSupported') throw new Tr(n);
          if ('EngineStartupError' in r.body.EngineNotStarted.reason) {
            let { msg: e, logs: t } = r.body.EngineNotStarted.reason.EngineStartupError;
            throw new vr(n, e, t);
          }
          if ('KnownEngineStartupError' in r.body.EngineNotStarted.reason) {
            let { msg: e, error_code: n } = r.body.EngineNotStarted.reason.KnownEngineStartupError;
            throw new T(e, t, n);
          }
          if ('HealthcheckTimeout' in r.body.EngineNotStarted.reason) {
            let { logs: e } = r.body.EngineNotStarted.reason.HealthcheckTimeout;
            throw new Pr(n, e);
          }
        }
        if ('InteractiveTransactionMisrouted' in r.body)
          throw new Cr(
            n,
            {
              IDParseError: 'Could not parse interactive transaction ID',
              NoQueryEngineFoundError:
                'Could not find Query Engine for the specified host and transaction ID',
              TransactionStartError: 'Could not start interactive transaction',
            }[r.body.InteractiveTransactionMisrouted.reason],
          );
        if ('InvalidRequestError' in r.body) throw new Sr(n, r.body.InvalidRequestError.reason);
      }
      if (e.status === 401 || e.status === 403) throw new Ir(n, qt(lo, r));
      if (e.status === 404) return new Ar(n, qt(so, r));
      if (e.status === 429) throw new Or(n, qt(uo, r));
      if (e.status === 504) throw new Rr(n, qt(oo, r));
      if (e.status >= 500) throw new $t(n, qt(ao, r));
      if (e.status >= 400) throw new xr(n, qt(io, r));
    }
    function qt(e, t) {
      return t.type === 'EmptyError' ? e : `${e}: ${JSON.stringify(t)}`;
    }
    function yl(e) {
      let t = 2 ** e * 50,
        n = t + (Math.ceil(Math.random() * t) - Math.ceil(t / 2));
      return new Promise((e) => setTimeout(() => e(n), n));
    }
    var qe = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    function bl(e) {
      let t = new TextEncoder().encode(e),
        n = '',
        r = t.byteLength,
        i = r % 3,
        a = r - i,
        o,
        s,
        c,
        l,
        u;
      for (let e = 0; e < a; e += 3)
        ((u = (t[e] << 16) | (t[e + 1] << 8) | t[e + 2]),
          (o = (u & 16515072) >> 18),
          (s = (u & 258048) >> 12),
          (c = (u & 4032) >> 6),
          (l = u & 63),
          (n += qe[o] + qe[s] + qe[c] + qe[l]));
      return (
        i == 1
          ? ((u = t[a]), (o = (u & 252) >> 2), (s = (u & 3) << 4), (n += qe[o] + qe[s] + '=='))
          : i == 2 &&
            ((u = (t[a] << 8) | t[a + 1]),
            (o = (u & 64512) >> 10),
            (s = (u & 1008) >> 4),
            (c = (u & 15) << 2),
            (n += qe[o] + qe[s] + qe[c] + '=')),
        n
      );
    }
    function El(e) {
      if (e.generator?.previewFeatures.some((e) => e.toLowerCase().includes('metrics')))
        throw new T(
          'The `metrics` preview feature is not yet available with Accelerate.\nPlease remove `metrics` from the `previewFeatures` in your schema.\n\nMore information about Accelerate: https://pris.ly/d/accelerate',
          e.clientVersion,
        );
    }
    function xm(e) {
      return e[0] * 1e3 + e[1] / 1e6;
    }
    function co(e) {
      return new Date(xm(e));
    }
    var wl = {
        '@prisma/debug': 'workspace:*',
        '@prisma/engines-version': '6.4.0-29.a9055b89e58b4b5bfb59600785423b1db3d0e75d',
        '@prisma/fetch-engine': 'workspace:*',
        '@prisma/get-platform': 'workspace:*',
      },
      _r = class extends le {
        constructor(e, t) {
          (super(
            `Cannot fetch data from service:
${e}`,
            S(t, !0),
          ),
            (this.name = 'RequestError'),
            (this.code = 'P5010'));
        }
      };
    w(_r, 'RequestError');
    async function ut(e, t, n = (e) => e) {
      let { clientVersion: r, ...i } = t,
        a = n(fetch);
      try {
        return await a(e, i);
      } catch (e) {
        throw new _r(e.message ?? 'Unknown error', {
          clientVersion: r,
          cause: e,
        });
      }
    }
    var vm = /^[1-9][0-9]*\.[0-9]+\.[0-9]+$/,
      xl = F('prisma:client:dataproxyEngine');
    async function Tm(e, t) {
      let n = wl['@prisma/engines-version'],
        r = t.clientVersion ?? 'unknown';
      if (process.env.PRISMA_CLIENT_DATA_PROXY_CLIENT_VERSION)
        return process.env.PRISMA_CLIENT_DATA_PROXY_CLIENT_VERSION;
      if (e.includes('accelerate') && r !== '0.0.0' && r !== 'in-memory') return r;
      let [i, a] = r?.split('-') ?? [];
      if (a === void 0 && vm.test(i)) return i;
      if (a !== void 0 || r === '0.0.0' || r === 'in-memory') {
        if (e.startsWith('localhost') || e.startsWith('127.0.0.1')) return '0.0.0';
        let [t] = n.split('-') ?? [],
          [i, a, o] = t.split('.'),
          s = await ut(Rm(`<=${i}.${a}.${o}`), { clientVersion: r });
        if (!s.ok)
          throw Error(
            `Failed to fetch stable Prisma version, unpkg.com status ${s.status} ${s.statusText}, response body: ${(await s.text()) || '<empty body>'}`,
          );
        let c = await s.text();
        xl('length of body fetched from unpkg.com', c.length);
        let l;
        try {
          l = JSON.parse(c);
        } catch (e) {
          throw (console.error('JSON.parse error: body fetched from unpkg.com: ', c), e);
        }
        return l.version;
      }
      throw new at('Only `major.minor.patch` versions are supported by Accelerate.', {
        clientVersion: r,
      });
    }
    async function Pl(e, t) {
      let n = await Tm(e, t);
      return (xl('version', n), n);
    }
    function Rm(e) {
      return encodeURI(`https://unpkg.com/prisma@${e}/package.json`);
    }
    var vl = 3,
      Mn = F('prisma:client:dataproxyEngine'),
      po = class {
        constructor({ apiKey: e, tracingHelper: t, logLevel: n, logQueries: r, engineHash: i }) {
          ((this.apiKey = e),
            (this.tracingHelper = t),
            (this.logLevel = n),
            (this.logQueries = r),
            (this.engineHash = i));
        }
        build({ traceparent: e, interactiveTransaction: t } = {}) {
          let n = {
            Authorization: `Bearer ${this.apiKey}`,
            'Prisma-Engine-Hash': this.engineHash,
          };
          (this.tracingHelper.isEnabled() &&
            (n.traceparent = e ?? this.tracingHelper.getTraceParent()),
            t && (n['X-transaction-id'] = t.id));
          let r = this.buildCaptureSettings();
          return (r.length > 0 && (n['X-capture-telemetry'] = r.join(', ')), n);
        }
        buildCaptureSettings() {
          let e = [];
          return (
            this.tracingHelper.isEnabled() && e.push('tracing'),
            this.logLevel && e.push(this.logLevel),
            this.logQueries && e.push('query'),
            e
          );
        }
      },
      Dr = class {
        constructor(e) {
          ((this.name = 'DataProxyEngine'),
            El(e),
            (this.config = e),
            (this.env = {
              ...e.env,
              ...(typeof process < 'u' ? process.env : {}),
            }),
            (this.inlineSchema = bl(e.inlineSchema)),
            (this.inlineDatasources = e.inlineDatasources),
            (this.inlineSchemaHash = e.inlineSchemaHash),
            (this.clientVersion = e.clientVersion),
            (this.engineHash = e.engineVersion),
            (this.logEmitter = e.logEmitter),
            (this.tracingHelper = e.tracingHelper));
        }
        apiKey() {
          return this.headerBuilder.apiKey;
        }
        version() {
          return this.engineHash;
        }
        async start() {
          (this.startPromise !== void 0 && (await this.startPromise),
            (this.startPromise = (async () => {
              let [e, t] = this.extractHostAndApiKey();
              ((this.host = e),
                (this.headerBuilder = new po({
                  apiKey: t,
                  tracingHelper: this.tracingHelper,
                  logLevel: this.config.logLevel,
                  logQueries: this.config.logQueries,
                  engineHash: this.engineHash,
                })),
                (this.remoteClientVersion = await Pl(e, this.config)),
                Mn('host', this.host));
            })()),
            await this.startPromise);
        }
        async stop() {}
        propagateResponseExtensions(e) {
          (e?.logs?.length &&
            e.logs.forEach((e) => {
              switch (e.level) {
                case 'debug':
                case 'trace':
                  Mn(e);
                  break;
                case 'error':
                case 'warn':
                case 'info':
                  this.logEmitter.emit(e.level, {
                    timestamp: co(e.timestamp),
                    message: e.attributes.message ?? '',
                    target: e.target,
                  });
                  break;
                case 'query':
                  this.logEmitter.emit('query', {
                    query: e.attributes.query ?? '',
                    timestamp: co(e.timestamp),
                    duration: e.attributes.duration_ms ?? 0,
                    params: e.attributes.params ?? '',
                    target: e.target,
                  });
                  break;
                default:
                  e.level;
              }
            }),
            e?.traces?.length && this.tracingHelper.dispatchEngineSpans(e.traces));
        }
        onBeforeExit() {
          throw Error('"beforeExit" hook is not applicable to the remote query engine');
        }
        async url(e) {
          return (
            await this.start(),
            `https://${this.host}/${this.remoteClientVersion}/${this.inlineSchemaHash}/${e}`
          );
        }
        async uploadSchema() {
          return this.tracingHelper.runInChildSpan(
            {
              name: 'schemaUpload',
              internal: !0,
            },
            async () => {
              let e = await ut(await this.url('schema'), {
                method: 'PUT',
                headers: this.headerBuilder.build(),
                body: this.inlineSchema,
                clientVersion: this.clientVersion,
              });
              e.ok || Mn('schema response status', e.status);
              let t = await kr(e, this.clientVersion);
              if (t)
                throw (
                  this.logEmitter.emit('warn', {
                    message: `Error while uploading schema: ${t.message}`,
                    timestamp: /* @__PURE__ */ new Date(),
                    target: '',
                  }),
                  t
                );
              this.logEmitter.emit('info', {
                message: `Schema (re)uploaded (hash: ${this.inlineSchemaHash})`,
                timestamp: /* @__PURE__ */ new Date(),
                target: '',
              });
            },
          );
        }
        request(e, { traceparent: t, interactiveTransaction: n, customDataProxyFetch: r }) {
          return this.requestInternal({
            body: e,
            traceparent: t,
            interactiveTransaction: n,
            customDataProxyFetch: r,
          });
        }
        async requestBatch(e, { traceparent: t, transaction: n, customDataProxyFetch: r }) {
          let i = n?.kind === 'itx' ? n.options : void 0,
            a = Dt(e, n);
          return (
            await this.requestInternal({
              body: a,
              customDataProxyFetch: r,
              interactiveTransaction: i,
              traceparent: t,
            })
          ).map(
            (e) => (
              e.extensions && this.propagateResponseExtensions(e.extensions),
              'errors' in e ? this.convertProtocolErrorsToClientError(e.errors) : e
            ),
          );
        }
        requestInternal({
          body: e,
          traceparent: t,
          customDataProxyFetch: n,
          interactiveTransaction: r,
        }) {
          return this.withRetry({
            actionGerund: 'querying',
            callback: async ({ logHttpCall: i }) => {
              let a = r ? `${r.payload.endpoint}/graphql` : await this.url('graphql');
              i(a);
              let o = await ut(
                a,
                {
                  method: 'POST',
                  headers: this.headerBuilder.build({
                    traceparent: t,
                    interactiveTransaction: r,
                  }),
                  body: JSON.stringify(e),
                  clientVersion: this.clientVersion,
                },
                n,
              );
              (o.ok || Mn('graphql response status', o.status),
                await this.handleError(await kr(o, this.clientVersion)));
              let s = await o.json();
              if ((s.extensions && this.propagateResponseExtensions(s.extensions), 'errors' in s))
                throw this.convertProtocolErrorsToClientError(s.errors);
              return 'batchResult' in s ? s.batchResult : s;
            },
          });
        }
        async transaction(e, t, n) {
          return this.withRetry({
            actionGerund: `${
              {
                start: 'starting',
                commit: 'committing',
                rollback: 'rolling back',
              }[e]
            } transaction`,
            callback: async ({ logHttpCall: r }) => {
              if (e === 'start') {
                let e = JSON.stringify({
                    max_wait: n.maxWait,
                    timeout: n.timeout,
                    isolation_level: n.isolationLevel,
                  }),
                  i = await this.url('transaction/start');
                r(i);
                let a = await ut(i, {
                  method: 'POST',
                  headers: this.headerBuilder.build({ traceparent: t.traceparent }),
                  body: e,
                  clientVersion: this.clientVersion,
                });
                await this.handleError(await kr(a, this.clientVersion));
                let o = await a.json(),
                  { extensions: s } = o;
                return (
                  s && this.propagateResponseExtensions(s),
                  {
                    id: o.id,
                    payload: { endpoint: o['data-proxy'].endpoint },
                  }
                );
              }
              {
                let i = `${n.payload.endpoint}/${e}`;
                r(i);
                let a = await ut(i, {
                  method: 'POST',
                  headers: this.headerBuilder.build({ traceparent: t.traceparent }),
                  clientVersion: this.clientVersion,
                });
                await this.handleError(await kr(a, this.clientVersion));
                let { extensions: o } = await a.json();
                o && this.propagateResponseExtensions(o);
                return;
              }
            },
          });
        }
        extractHostAndApiKey() {
          let e = { clientVersion: this.clientVersion },
            t = Object.keys(this.inlineDatasources)[0],
            n = Ft({
              inlineDatasources: this.inlineDatasources,
              overrideDatasources: this.config.overrideDatasources,
              clientVersion: this.clientVersion,
              env: this.env,
            }),
            r;
          try {
            r = new URL(n);
          } catch {
            throw new st(
              `Error validating datasource \`${t}\`: the URL must start with the protocol \`prisma://\``,
              e,
            );
          }
          let { protocol: i, host: a, searchParams: o } = r;
          if (i !== 'prisma:' && i !== Yr)
            throw new st(
              `Error validating datasource \`${t}\`: the URL must start with the protocol \`prisma://\``,
              e,
            );
          let s = o.get('api_key');
          if (s === null || s.length < 1)
            throw new st(
              `Error validating datasource \`${t}\`: the URL must contain a valid API key`,
              e,
            );
          return [a, s];
        }
        metrics() {
          throw new at('Metrics are not yet supported for Accelerate', {
            clientVersion: this.clientVersion,
          });
        }
        async withRetry(e) {
          for (let t = 0; ; t++) {
            let n = (e) => {
              this.logEmitter.emit('info', {
                message: `Calling ${e} (n=${t})`,
                timestamp: /* @__PURE__ */ new Date(),
                target: '',
              });
            };
            try {
              return await e.callback({ logHttpCall: n });
            } catch (n) {
              if (!(n instanceof le) || !n.isRetryable) throw n;
              if (t >= vl) throw n instanceof Mt ? n.cause : n;
              this.logEmitter.emit('warn', {
                message: `Attempt ${t + 1}/${vl} failed for ${e.actionGerund}: ${n.message ?? '(unknown)'}`,
                timestamp: /* @__PURE__ */ new Date(),
                target: '',
              });
              let r = await yl(t);
              this.logEmitter.emit('warn', {
                message: `Retrying after ${r}ms`,
                timestamp: /* @__PURE__ */ new Date(),
                target: '',
              });
            }
          }
        }
        async handleError(e) {
          if (e instanceof lt)
            throw (
              await this.uploadSchema(),
              new Mt({
                clientVersion: this.clientVersion,
                cause: e,
              })
            );
          if (e) throw e;
        }
        convertProtocolErrorsToClientError(e) {
          return e.length === 1
            ? Nt(e[0], this.config.clientVersion, this.config.activeProvider)
            : new B(JSON.stringify(e), { clientVersion: this.config.clientVersion });
        }
        applyPendingMigrations() {
          throw Error('Method not implemented.');
        }
      };
    function Tl(e) {
      if (e?.kind === 'itx') return e.options.id;
    }
    var fo = _(__require('os')),
      Rl = _(__require('path')),
      mo = Symbol('PrismaLibraryEngineCache');
    function Cm() {
      let e = globalThis;
      return (e[mo] === void 0 && (e[mo] = {}), e[mo]);
    }
    function Sm(e) {
      let t = Cm();
      if (t[e] !== void 0) return t[e];
      let n = Rl.default.toNamespacedPath(e),
        r = { exports: {} },
        i = 0;
      return (
        process.platform !== 'win32' &&
          (i = fo.default.constants.dlopen.RTLD_LAZY | fo.default.constants.dlopen.RTLD_DEEPBIND),
        process.dlopen(r, n, i),
        (t[e] = r.exports),
        r.exports
      );
    }
    var Cl = {
        async loadLibrary(e) {
          let t = await oi(),
            n = await cl('library', e);
          try {
            return e.tracingHelper.runInChildSpan(
              {
                name: 'loadLibrary',
                internal: !0,
              },
              () => Sm(n),
            );
          } catch (r) {
            throw new T(
              bi({
                e: r,
                platformInfo: t,
                id: n,
              }),
              e.clientVersion,
            );
          }
        },
      },
      go,
      Sl = {
        async loadLibrary(e) {
          let { clientVersion: t, adapter: n, engineWasm: r } = e;
          if (n === void 0)
            throw new T(
              `The \`adapter\` option for \`PrismaClient\` is required in this context (${_n().prettyName})`,
              t,
            );
          if (r === void 0) throw new T('WASM engine was unexpectedly `undefined`', t);
          return (
            go === void 0 &&
              (go = (async () => {
                let e = r.getRuntime(),
                  n = await r.getQueryEngineWasmModule();
                if (n == null)
                  throw new T(
                    'The loaded wasm module was unexpectedly `undefined` or `null` once loaded',
                    t,
                  );
                let i = { './query_engine_bg.js': e },
                  a = new WebAssembly.Instance(n, i);
                return (e.__wbg_set_wasm(a.exports), e.QueryEngine);
              })()),
            {
              debugPanic() {
                return Promise.reject('{}');
              },
              dmmf() {
                return Promise.resolve('{}');
              },
              version() {
                return {
                  commit: 'unknown',
                  version: 'unknown',
                };
              },
              QueryEngine: await go,
            }
          );
        },
      },
      Am = 'P2036',
      Ie = F('prisma:client:libraryEngine');
    function Im(e) {
      return e.item_type === 'query' && 'query' in e;
    }
    function Om(e) {
      return 'level' in e && e.level === 'error' && e.message === 'PANIC';
    }
    var Al = [...Xn, 'native'],
      km = 18446744073709551615n,
      ho = 1n;
    function _m() {
      let e = ho++;
      return (ho > km && (ho = 1n), e);
    }
    var Vt = class {
      constructor(e, t) {
        ((this.name = 'LibraryEngine'),
          (this.libraryLoader = t ?? Cl),
          e.engineWasm !== void 0 && (this.libraryLoader = t ?? Sl),
          (this.config = e),
          (this.libraryStarted = !1),
          (this.logQueries = e.logQueries ?? !1),
          (this.logLevel = e.logLevel ?? 'error'),
          (this.logEmitter = e.logEmitter),
          (this.datamodel = e.inlineSchema),
          (this.tracingHelper = e.tracingHelper),
          e.enableDebugLogs && (this.logLevel = 'debug'));
        let n = Object.keys(e.overrideDatasources)[0],
          r = e.overrideDatasources[n]?.url;
        (n !== void 0 && r !== void 0 && (this.datasourceOverrides = { [n]: r }),
          (this.libraryInstantiationPromise = this.instantiateLibrary()));
      }
      wrapEngine(e) {
        return {
          applyPendingMigrations: e.applyPendingMigrations?.bind(e),
          commitTransaction: this.withRequestId(e.commitTransaction.bind(e)),
          connect: this.withRequestId(e.connect.bind(e)),
          disconnect: this.withRequestId(e.disconnect.bind(e)),
          metrics: e.metrics?.bind(e),
          query: this.withRequestId(e.query.bind(e)),
          rollbackTransaction: this.withRequestId(e.rollbackTransaction.bind(e)),
          sdlSchema: e.sdlSchema?.bind(e),
          startTransaction: this.withRequestId(e.startTransaction.bind(e)),
          trace: e.trace.bind(e),
        };
      }
      withRequestId(e) {
        return async (...t) => {
          let n = _m().toString();
          try {
            return await e(...t, n);
          } finally {
            if (this.tracingHelper.isEnabled()) {
              let e = await this.engine?.trace(n);
              if (e) {
                let t = JSON.parse(e);
                this.tracingHelper.dispatchEngineSpans(t.spans);
              }
            }
          }
        };
      }
      async applyPendingMigrations() {
        throw Error('Cannot call this method from this type of engine instance');
      }
      async transaction(e, t, n) {
        await this.start();
        let r = JSON.stringify(t),
          i;
        if (e === 'start') {
          let e = JSON.stringify({
            max_wait: n.maxWait,
            timeout: n.timeout,
            isolation_level: n.isolationLevel,
          });
          i = await this.engine?.startTransaction(e, r);
        } else
          e === 'commit'
            ? (i = await this.engine?.commitTransaction(n.id, r))
            : e === 'rollback' && (i = await this.engine?.rollbackTransaction(n.id, r));
        let a = this.parseEngineResponse(i);
        if (Dm(a)) {
          let e = this.getExternalAdapterError(a);
          throw e
            ? e.error
            : new ee(a.message, {
                code: a.error_code,
                clientVersion: this.config.clientVersion,
                meta: a.meta,
              });
        }
        if (typeof a.message == 'string')
          throw new B(a.message, { clientVersion: this.config.clientVersion });
        return a;
      }
      async instantiateLibrary() {
        if ((Ie('internalSetup'), this.libraryInstantiationPromise))
          return this.libraryInstantiationPromise;
        (Zn(),
          (this.binaryTarget = await this.getCurrentBinaryTarget()),
          await this.tracingHelper.runInChildSpan('load_engine', () => this.loadEngine()),
          this.version());
      }
      async getCurrentBinaryTarget() {
        {
          if (this.binaryTarget) return this.binaryTarget;
          let e = await this.tracingHelper.runInChildSpan('detect_platform', () => nt());
          if (!Al.includes(e))
            throw new T(
              `Unknown ${de('PRISMA_QUERY_ENGINE_LIBRARY')} ${de(K(e))}. Possible binaryTargets: ${Ve(Al.join(', '))} or a path to the query engine library.
You may have to run ${Ve('prisma generate')} for your changes to take effect.`,
              this.config.clientVersion,
            );
          return e;
        }
      }
      parseEngineResponse(e) {
        if (!e)
          throw new B('Response from the Engine was empty', {
            clientVersion: this.config.clientVersion,
          });
        try {
          return JSON.parse(e);
        } catch {
          throw new B('Unable to JSON.parse response from engine', {
            clientVersion: this.config.clientVersion,
          });
        }
      }
      async loadEngine() {
        if (!this.engine) {
          this.QueryEngineConstructor ||=
            ((this.library = await this.libraryLoader.loadLibrary(this.config)),
            this.library.QueryEngine);
          try {
            let e = new WeakRef(this),
              { adapter: t } = this.config;
            (t && Ie('Using driver adapter: %O', t),
              (this.engine = this.wrapEngine(
                new this.QueryEngineConstructor(
                  {
                    datamodel: this.datamodel,
                    env: process.env,
                    logQueries: this.config.logQueries ?? !1,
                    ignoreEnvVarErrors: !0,
                    datasourceOverrides: this.datasourceOverrides ?? {},
                    logLevel: this.logLevel,
                    configDir: this.config.cwd,
                    engineProtocol: 'json',
                    enableTracing: this.tracingHelper.isEnabled(),
                  },
                  (t) => {
                    e.deref()?.logger(t);
                  },
                  t,
                ),
              )));
          } catch (e) {
            let t = e,
              n = this.parseInitError(t.message);
            throw typeof n == 'string'
              ? t
              : new T(n.message, this.config.clientVersion, n.error_code);
          }
        }
      }
      logger(e) {
        let t = this.parseEngineResponse(e);
        t &&
          ((t.level = t?.level.toLowerCase() ?? 'unknown'),
          Im(t)
            ? this.logEmitter.emit('query', {
                timestamp: /* @__PURE__ */ new Date(),
                query: t.query,
                params: t.params,
                duration: Number(t.duration_ms),
                target: t.module_path,
              })
            : Om(t)
              ? (this.loggerRustPanic = new ce(
                  yo(this, `${t.message}: ${t.reason} in ${t.file}:${t.line}:${t.column}`),
                  this.config.clientVersion,
                ))
              : this.logEmitter.emit(t.level, {
                  timestamp: /* @__PURE__ */ new Date(),
                  message: t.message,
                  target: t.module_path,
                }));
      }
      parseInitError(e) {
        try {
          return JSON.parse(e);
        } catch {}
        return e;
      }
      parseRequestError(e) {
        try {
          return JSON.parse(e);
        } catch {}
        return e;
      }
      onBeforeExit() {
        throw Error(
          '"beforeExit" hook is not applicable to the library engine since Prisma 5.0.0, it is only relevant and implemented for the binary engine. Please add your event listener to the `process` object directly instead.',
        );
      }
      async start() {
        if (
          (await this.libraryInstantiationPromise,
          await this.libraryStoppingPromise,
          this.libraryStartingPromise)
        )
          return (
            Ie(`library already starting, this.libraryStarted: ${this.libraryStarted}`),
            this.libraryStartingPromise
          );
        if (this.libraryStarted) return;
        let e = async () => {
          Ie('library starting');
          try {
            let e = { traceparent: this.tracingHelper.getTraceParent() };
            (await this.engine?.connect(JSON.stringify(e)),
              (this.libraryStarted = !0),
              Ie('library started'));
          } catch (e) {
            let t = this.parseInitError(e.message);
            throw typeof t == 'string'
              ? e
              : new T(t.message, this.config.clientVersion, t.error_code);
          } finally {
            this.libraryStartingPromise = void 0;
          }
        };
        return (
          (this.libraryStartingPromise = this.tracingHelper.runInChildSpan('connect', e)),
          this.libraryStartingPromise
        );
      }
      async stop() {
        if (
          (await this.libraryStartingPromise,
          await this.executingQueryPromise,
          this.libraryStoppingPromise)
        )
          return (Ie('library is already stopping'), this.libraryStoppingPromise);
        if (!this.libraryStarted) return;
        let e = async () => {
          (await new Promise((e) => setTimeout(e, 5)), Ie('library stopping'));
          let e = { traceparent: this.tracingHelper.getTraceParent() };
          (await this.engine?.disconnect(JSON.stringify(e)),
            (this.libraryStarted = !1),
            (this.libraryStoppingPromise = void 0),
            Ie('library stopped'));
        };
        return (
          (this.libraryStoppingPromise = this.tracingHelper.runInChildSpan('disconnect', e)),
          this.libraryStoppingPromise
        );
      }
      version() {
        return (
          (this.versionInfo = this.library?.version()),
          this.versionInfo?.version ?? 'unknown'
        );
      }
      debugPanic(e) {
        return this.library?.debugPanic(e);
      }
      async request(e, { traceparent: t, interactiveTransaction: n }) {
        Ie(`sending request, this.libraryStarted: ${this.libraryStarted}`);
        let r = JSON.stringify({ traceparent: t }),
          i = JSON.stringify(e);
        try {
          (await this.start(),
            (this.executingQueryPromise = this.engine?.query(i, r, n?.id)),
            (this.lastQuery = i));
          let e = this.parseEngineResponse(await this.executingQueryPromise);
          if (e.errors)
            throw e.errors.length === 1
              ? this.buildQueryError(e.errors[0])
              : new B(JSON.stringify(e.errors), { clientVersion: this.config.clientVersion });
          if (this.loggerRustPanic) throw this.loggerRustPanic;
          return { data: e };
        } catch (e) {
          if (e instanceof T) throw e;
          if (e.code === 'GenericFailure' && e.message?.startsWith('PANIC:'))
            throw new ce(yo(this, e.message), this.config.clientVersion);
          let t = this.parseRequestError(e.message);
          throw typeof t == 'string'
            ? e
            : new B(
                `${t.message}
${t.backtrace}`,
                { clientVersion: this.config.clientVersion },
              );
        }
      }
      async requestBatch(e, { transaction: t, traceparent: n }) {
        Ie('requestBatch');
        let r = Dt(e, t);
        (await this.start(),
          (this.lastQuery = JSON.stringify(r)),
          (this.executingQueryPromise = this.engine.query(
            this.lastQuery,
            JSON.stringify({ traceparent: n }),
            Tl(t),
          )));
        let i = await this.executingQueryPromise,
          a = this.parseEngineResponse(i);
        if (a.errors)
          throw a.errors.length === 1
            ? this.buildQueryError(a.errors[0])
            : new B(JSON.stringify(a.errors), { clientVersion: this.config.clientVersion });
        let { batchResult: o, errors: s } = a;
        if (Array.isArray(o))
          return o.map((e) =>
            e.errors && e.errors.length > 0
              ? (this.loggerRustPanic ?? this.buildQueryError(e.errors[0]))
              : { data: e },
          );
        throw s && s.length === 1 ? Error(s[0].error) : Error(JSON.stringify(a));
      }
      buildQueryError(e) {
        if (e.user_facing_error.is_panic)
          return new ce(yo(this, e.user_facing_error.message), this.config.clientVersion);
        let t = this.getExternalAdapterError(e.user_facing_error);
        return t ? t.error : Nt(e, this.config.clientVersion, this.config.activeProvider);
      }
      getExternalAdapterError(e) {
        if (e.error_code === Am && this.config.adapter) {
          let t = e.meta?.id;
          zr(typeof t == 'number', 'Malformed external JS error received from the engine');
          let n = this.config.adapter.errorRegistry.consumeError(t);
          return (zr(n, 'External error with reported id was not registered'), n);
        }
      }
      async metrics(e) {
        await this.start();
        let t = await this.engine.metrics(JSON.stringify(e));
        return e.format === 'prometheus' ? t : this.parseEngineResponse(t);
      }
    };
    function Dm(e) {
      return typeof e == 'object' && !!e && e.error_code !== void 0;
    }
    function yo(e, t) {
      return hl({
        binaryTarget: e.binaryTarget,
        title: t,
        version: e.config.clientVersion,
        engineVersion: e.versionInfo?.commit,
        database: e.config.activeProvider,
        query: e.lastQuery,
      });
    }
    function Il({ copyEngine: e = !0 }, t) {
      let n;
      try {
        n = Ft({
          inlineDatasources: t.inlineDatasources,
          overrideDatasources: t.overrideDatasources,
          env: {
            ...t.env,
            ...process.env,
          },
          clientVersion: t.clientVersion,
        });
      } catch {}
      let r = !!(n?.startsWith('prisma://') || Ti(n));
      e &&
        r &&
        nr(
          'recommend--no-engine',
          'In production, we recommend using `prisma generate --no-engine` (See: `prisma generate --help`)',
        );
      let i = ht(t.generator),
        a = r || !e,
        o = !!t.adapter,
        s = i === 'library',
        c = i === 'binary',
        l = i === 'client';
      if (a && o) {
        let r;
        throw (
          (r = e
            ? n?.startsWith('prisma://')
              ? [
                  'Prisma Client was configured to use the `adapter` option but the URL was a `prisma://` URL.',
                  'Please either use the `prisma://` URL or remove the `adapter` from the Prisma Client constructor.',
                ]
              : [
                  'Prisma Client was configured to use both the `adapter` and Accelerate, please chose one.',
                ]
            : [
                'Prisma Client was configured to use the `adapter` option but `prisma generate` was run with `--no-engine`.',
                'Please run `prisma generate` without `--no-engine` to be able to use Prisma Client with the adapter.',
              ]),
          new te(r.join('\n'), { clientVersion: t.clientVersion })
        );
      }
      return a ? new Dr(t) : new Vt(t);
    }
    function $n({ generator: e }) {
      return e?.previewFeatures ?? [];
    }
    var Ol = (e) => ({ command: e }),
      kl = (e) => e.strings.reduce((e, t, n) => `${e}@P${n}${t}`);
    function jt(e) {
      try {
        return _l(e, 'fast');
      } catch {
        return _l(e, 'slow');
      }
    }
    function _l(e, t) {
      return JSON.stringify(e.map((e) => Nl(e, t)));
    }
    function Nl(e, t) {
      if (Array.isArray(e)) return e.map((e) => Nl(e, t));
      if (typeof e == 'bigint')
        return {
          prisma__type: 'bigint',
          prisma__value: e.toString(),
        };
      if (Pt(e))
        return {
          prisma__type: 'date',
          prisma__value: e.toJSON(),
        };
      if (Te.isDecimal(e))
        return {
          prisma__type: 'decimal',
          prisma__value: e.toJSON(),
        };
      if (Buffer.isBuffer(e))
        return {
          prisma__type: 'bytes',
          prisma__value: e.toString('base64'),
        };
      if (Nm(e))
        return {
          prisma__type: 'bytes',
          prisma__value: Buffer.from(e).toString('base64'),
        };
      if (ArrayBuffer.isView(e)) {
        let { buffer: t, byteOffset: n, byteLength: r } = e;
        return {
          prisma__type: 'bytes',
          prisma__value: Buffer.from(t, n, r).toString('base64'),
        };
      }
      return typeof e == 'object' && t === 'slow' ? Ll(e) : e;
    }
    function Nm(e) {
      return e instanceof ArrayBuffer || e instanceof SharedArrayBuffer
        ? !0
        : typeof e == 'object' && e
          ? e[Symbol.toStringTag] === 'ArrayBuffer' || e[Symbol.toStringTag] === 'SharedArrayBuffer'
          : !1;
    }
    function Ll(e) {
      if (typeof e != 'object' || !e) return e;
      if (typeof e.toJSON == 'function') return e.toJSON();
      if (Array.isArray(e)) return e.map(Dl);
      let t = {};
      for (let n of Object.keys(e)) t[n] = Dl(e[n]);
      return t;
    }
    function Dl(e) {
      return typeof e == 'bigint' ? e.toString() : Ll(e);
    }
    var Lm = ['$connect', '$disconnect', '$on', '$transaction', '$use', '$extends'],
      Fl = Lm,
      Fm = /^(\s*alter\s)/i,
      Ml = F('prisma:client');
    function bo(e, t, n, r) {
      if ((e === 'postgresql' || e === 'cockroachdb') && n.length > 0 && Fm.exec(t))
        throw Error(`Running ALTER using ${r} is not supported
Using the example below you can still execute your query with Prisma, but please note that it is vulnerable to SQL injection attacks and requires you to take care of input sanitization.

Example:
  await prisma.$executeRawUnsafe(\`ALTER USER prisma WITH PASSWORD '\${password}'\`)

More Information: https://pris.ly/d/execute-raw
`);
    }
    var Eo =
        ({ clientMethod: e, activeProvider: t }) =>
        (n) => {
          let r = '',
            i;
          if (Ca(n))
            ((r = n.sql),
              (i = {
                values: jt(n.values),
                __prismaRawParameters__: !0,
              }));
          else if (Array.isArray(n)) {
            let [e, ...t] = n;
            ((r = e),
              (i = {
                values: jt(t || []),
                __prismaRawParameters__: !0,
              }));
          } else
            switch (t) {
              case 'sqlite':
              case 'mysql':
                ((r = n.sql),
                  (i = {
                    values: jt(n.values),
                    __prismaRawParameters__: !0,
                  }));
                break;
              case 'cockroachdb':
              case 'postgresql':
              case 'postgres':
                ((r = n.text),
                  (i = {
                    values: jt(n.values),
                    __prismaRawParameters__: !0,
                  }));
                break;
              case 'sqlserver':
                ((r = kl(n)),
                  (i = {
                    values: jt(n.values),
                    __prismaRawParameters__: !0,
                  }));
                break;
              default:
                throw Error(`The ${t} provider does not support ${e}`);
            }
          return (
            i?.values ? Ml(`prisma.${e}(${r}, ${i.values})`) : Ml(`prisma.${e}(${r})`),
            {
              query: r,
              parameters: i,
            }
          );
        },
      $l = {
        requestArgsToMiddlewareArgs(e) {
          return [e.strings, ...e.values];
        },
        middlewareArgsToRequestArgs(e) {
          let [t, ...n] = e;
          return new ae(t, n);
        },
      },
      ql = {
        requestArgsToMiddlewareArgs(e) {
          return [e];
        },
        middlewareArgsToRequestArgs(e) {
          return e[0];
        },
      };
    function wo(e) {
      return function (t, n) {
        let r,
          i = (n = e) => {
            try {
              return n === void 0 || n?.kind === 'itx' ? (r ??= Vl(t(n))) : Vl(t(n));
            } catch (e) {
              return Promise.reject(e);
            }
          };
        return {
          get spec() {
            return n;
          },
          then(e, t) {
            return i().then(e, t);
          },
          catch(e) {
            return i().catch(e);
          },
          finally(e) {
            return i().finally(e);
          },
          requestTransaction(e) {
            let t = i(e);
            return t.requestTransaction ? t.requestTransaction(e) : t;
          },
          [Symbol.toStringTag]: 'PrismaPromise',
        };
      };
    }
    function Vl(e) {
      return typeof e.then == 'function' ? e : Promise.resolve(e);
    }
    var Mm = mi.split('.')[0],
      $m = {
        isEnabled() {
          return !1;
        },
        getTraceParent() {
          return '00-10-10-00';
        },
        dispatchEngineSpans() {},
        getActiveContext() {},
        runInChildSpan(e, t) {
          return t();
        },
      },
      xo = class {
        isEnabled() {
          return this.getGlobalTracingHelper().isEnabled();
        }
        getTraceParent(e) {
          return this.getGlobalTracingHelper().getTraceParent(e);
        }
        dispatchEngineSpans(e) {
          return this.getGlobalTracingHelper().dispatchEngineSpans(e);
        }
        getActiveContext() {
          return this.getGlobalTracingHelper().getActiveContext();
        }
        runInChildSpan(e, t) {
          return this.getGlobalTracingHelper().runInChildSpan(e, t);
        }
        getGlobalTracingHelper() {
          let e = globalThis[`V${Mm}_PRISMA_INSTRUMENTATION`],
            t = globalThis.PRISMA_INSTRUMENTATION;
          return e?.helper ?? t?.helper ?? $m;
        }
      };
    function jl() {
      return new xo();
    }
    function Bl(e, t = () => {}) {
      let n,
        r = new Promise((e) => (n = e));
      return {
        then(i) {
          return (--e === 0 && n(t()), i?.(r));
        },
      };
    }
    function Ul(e) {
      return typeof e == 'string'
        ? e
        : e.reduce(
            (e, t) => {
              let n = typeof t == 'string' ? t : t.level;
              return n === 'query' ? e : e && (t === 'info' || e === 'info') ? 'info' : n;
            },
            void 0,
          );
    }
    var qn = class {
        constructor() {
          this._middlewares = [];
        }
        use(e) {
          this._middlewares.push(e);
        }
        get(e) {
          return this._middlewares[e];
        }
        has(e) {
          return !!this._middlewares[e];
        }
        length() {
          return this._middlewares.length;
        }
      },
      Ql = _(Oi());
    function Vn(e) {
      return typeof e.batchRequestIdx == 'number';
    }
    function Gl(e) {
      if (e.action !== 'findUnique' && e.action !== 'findUniqueOrThrow') return;
      let t = [];
      return (
        e.modelName && t.push(e.modelName),
        e.query.arguments && t.push(Po(e.query.arguments)),
        t.push(Po(e.query.selection)),
        t.join('')
      );
    }
    function Po(e) {
      return `(${Object.keys(e)
        .sort()
        .map((t) => {
          let n = e[t];
          return typeof n == 'object' && n ? `(${t} ${Po(n)})` : t;
        })
        .join(' ')})`;
    }
    var qm = {
      aggregate: !1,
      aggregateRaw: !1,
      createMany: !0,
      createManyAndReturn: !0,
      createOne: !0,
      deleteMany: !0,
      deleteOne: !0,
      executeRaw: !0,
      findFirst: !1,
      findFirstOrThrow: !1,
      findMany: !1,
      findRaw: !1,
      findUnique: !1,
      findUniqueOrThrow: !1,
      groupBy: !1,
      queryRaw: !1,
      runCommandRaw: !0,
      updateMany: !0,
      updateManyAndReturn: !0,
      updateOne: !0,
      upsertOne: !0,
    };
    function vo(e) {
      return qm[e];
    }
    var jn = class {
      constructor(e) {
        ((this.options = e), (this.tickActive = !1), (this.batches = {}));
      }
      request(e) {
        let t = this.options.batchBy(e);
        return t
          ? (this.batches[t] ||
              ((this.batches[t] = []),
              this.tickActive ||
                ((this.tickActive = !0),
                process.nextTick(() => {
                  (this.dispatchBatches(), (this.tickActive = !1));
                }))),
            new Promise((n, r) => {
              this.batches[t].push({
                request: e,
                resolve: n,
                reject: r,
              });
            }))
          : this.options.singleLoader(e);
      }
      dispatchBatches() {
        for (let e in this.batches) {
          let t = this.batches[e];
          (delete this.batches[e],
            t.length === 1
              ? this.options
                  .singleLoader(t[0].request)
                  .then((e) => {
                    e instanceof Error ? t[0].reject(e) : t[0].resolve(e);
                  })
                  .catch((e) => {
                    t[0].reject(e);
                  })
              : (t.sort((e, t) => this.options.batchOrder(e.request, t.request)),
                this.options
                  .batchLoader(t.map((e) => e.request))
                  .then((e) => {
                    if (e instanceof Error) for (let n = 0; n < t.length; n++) t[n].reject(e);
                    else
                      for (let n = 0; n < t.length; n++) {
                        let r = e[n];
                        r instanceof Error ? t[n].reject(r) : t[n].resolve(r);
                      }
                  })
                  .catch((e) => {
                    for (let n = 0; n < t.length; n++) t[n].reject(e);
                  })));
        }
      }
      get [Symbol.toStringTag]() {
        return 'DataLoader';
      }
    };
    function ct(e, t) {
      if (t === null) return t;
      switch (e) {
        case 'bigint':
          return BigInt(t);
        case 'bytes': {
          let { buffer: e, byteOffset: n, byteLength: r } = Buffer.from(t, 'base64');
          return new Uint8Array(e, n, r);
        }
        case 'decimal':
          return new Te(t);
        case 'datetime':
        case 'date':
          return new Date(t);
        case 'time':
          return /* @__PURE__ */ new Date(`1970-01-01T${t}Z`);
        case 'bigint-array':
          return t.map((e) => ct('bigint', e));
        case 'bytes-array':
          return t.map((e) => ct('bytes', e));
        case 'decimal-array':
          return t.map((e) => ct('decimal', e));
        case 'datetime-array':
          return t.map((e) => ct('datetime', e));
        case 'date-array':
          return t.map((e) => ct('date', e));
        case 'time-array':
          return t.map((e) => ct('time', e));
        default:
          return t;
      }
    }
    function Bn(e) {
      let t = [],
        n = Vm(e);
      for (let r = 0; r < e.rows.length; r++) {
        let i = e.rows[r],
          a = { ...n };
        for (let t = 0; t < i.length; t++) a[e.columns[t]] = ct(e.types[t], i[t]);
        t.push(a);
      }
      return t;
    }
    function Vm(e) {
      let t = {};
      for (let n = 0; n < e.columns.length; n++) t[e.columns[n]] = null;
      return t;
    }
    var jm = F('prisma:client:request_handler'),
      Un = class {
        constructor(e, t) {
          ((this.logEmitter = t),
            (this.client = e),
            (this.dataloader = new jn({
              batchLoader: za(async ({ requests: e, customDataProxyFetch: t }) => {
                let { transaction: n, otelParentCtx: r } = e[0],
                  i = e.map((e) => e.protocolQuery),
                  a = this.client._tracingHelper.getTraceParent(r),
                  o = e.some((e) => vo(e.protocolQuery.action));
                return (
                  await this.client._engine.requestBatch(i, {
                    traceparent: a,
                    transaction: Bm(n),
                    containsWrite: o,
                    customDataProxyFetch: t,
                  })
                ).map((t, n) => {
                  if (t instanceof Error) return t;
                  try {
                    return this.mapQueryEngineResult(e[n], t);
                  } catch (e) {
                    return e;
                  }
                });
              }),
              singleLoader: async (e) => {
                let t = e.transaction?.kind === 'itx' ? Jl(e.transaction) : void 0,
                  n = await this.client._engine.request(e.protocolQuery, {
                    traceparent: this.client._tracingHelper.getTraceParent(),
                    interactiveTransaction: t,
                    isWrite: vo(e.protocolQuery.action),
                    customDataProxyFetch: e.customDataProxyFetch,
                  });
                return this.mapQueryEngineResult(e, n);
              },
              batchBy: (e) =>
                e.transaction?.id ? `transaction-${e.transaction.id}` : Gl(e.protocolQuery),
              batchOrder(e, t) {
                return e.transaction?.kind === 'batch' && t.transaction?.kind === 'batch'
                  ? e.transaction.index - t.transaction.index
                  : 0;
              },
            })));
        }
        async request(e) {
          try {
            return await this.dataloader.request(e);
          } catch (t) {
            let { clientMethod: n, callsite: r, transaction: i, args: a, modelName: o } = e;
            this.handleAndLogRequestError({
              error: t,
              clientMethod: n,
              callsite: r,
              transaction: i,
              args: a,
              modelName: o,
              globalOmit: e.globalOmit,
            });
          }
        }
        mapQueryEngineResult({ dataPath: e, unpacker: t }, n) {
          let r = n?.data,
            i = this.unpack(r, e, t);
          return process.env.PRISMA_CLIENT_GET_TIME ? { data: i } : i;
        }
        handleAndLogRequestError(e) {
          try {
            this.handleRequestError(e);
          } catch (t) {
            throw (
              this.logEmitter &&
                this.logEmitter.emit('error', {
                  message: t.message,
                  target: e.clientMethod,
                  timestamp: /* @__PURE__ */ new Date(),
                }),
              t
            );
          }
        }
        handleRequestError({
          error: e,
          clientMethod: t,
          callsite: n,
          transaction: r,
          args: i,
          modelName: a,
          globalOmit: o,
        }) {
          if ((jm(e), Um(e, r))) throw e;
          e instanceof ee &&
            Gm(e) &&
            Pn({
              args: i,
              errors: [Wl(e.meta)],
              callsite: n,
              errorFormat: this.client._errorFormat,
              originalMethod: t,
              clientVersion: this.client._clientVersion,
              globalOmit: o,
            });
          let s = e.message;
          if (
            (n &&
              (s = dn({
                callsite: n,
                originalMethod: t,
                isPanic: e.isPanic,
                showColors: this.client._errorFormat === 'pretty',
                message: s,
              })),
            (s = this.sanitizeMessage(s)),
            e.code)
          ) {
            let t = a
              ? {
                  modelName: a,
                  ...e.meta,
                }
              : e.meta;
            throw new ee(s, {
              code: e.code,
              clientVersion: this.client._clientVersion,
              meta: t,
              batchRequestIdx: e.batchRequestIdx,
            });
          }
          throw e.isPanic
            ? new ce(s, this.client._clientVersion)
            : e instanceof B
              ? new B(s, {
                  clientVersion: this.client._clientVersion,
                  batchRequestIdx: e.batchRequestIdx,
                })
              : e instanceof T
                ? new T(s, this.client._clientVersion)
                : e instanceof ce
                  ? new ce(s, this.client._clientVersion)
                  : ((e.clientVersion = this.client._clientVersion), e);
        }
        sanitizeMessage(e) {
          return this.client._errorFormat && this.client._errorFormat !== 'pretty'
            ? (0, Ql.default)(e)
            : e;
        }
        unpack(e, t, n) {
          if (!e || (e.data && (e = e.data), !e)) return e;
          let r = Object.keys(e)[0],
            i = Object.values(e)[0],
            a = Xi(
              i,
              t.filter((e) => e !== 'select' && e !== 'include'),
            ),
            o = r === 'queryRaw' ? Bn(a) : wt(a);
          return n ? n(o) : o;
        }
        get [Symbol.toStringTag]() {
          return 'RequestHandler';
        }
      };
    function Bm(e) {
      if (e) {
        if (e.kind === 'batch')
          return {
            kind: 'batch',
            options: { isolationLevel: e.isolationLevel },
          };
        if (e.kind === 'itx')
          return {
            kind: 'itx',
            options: Jl(e),
          };
        Fe(e, 'Unknown transaction kind');
      }
    }
    function Jl(e) {
      return {
        id: e.id,
        payload: e.payload,
      };
    }
    function Um(e, t) {
      return Vn(e) && t?.kind === 'batch' && e.batchRequestIdx !== t.index;
    }
    function Gm(e) {
      return e.code === 'P2009' || e.code === 'P2012';
    }
    function Wl(e) {
      if (e.kind === 'Union')
        return {
          kind: 'Union',
          errors: e.errors.map(Wl),
        };
      if (Array.isArray(e.selectionPath)) {
        let [, ...t] = e.selectionPath;
        return {
          ...e,
          selectionPath: t,
        };
      }
      return e;
    }
    var Hl = '6.4.1',
      Kl = Hl,
      eu = _(qi()),
      N = class extends Error {
        constructor(e) {
          (super(e + '\nRead more at https://pris.ly/d/client-constructor'),
            (this.name = 'PrismaClientConstructorValidationError'));
        }
        get [Symbol.toStringTag]() {
          return 'PrismaClientConstructorValidationError';
        }
      };
    w(N, 'PrismaClientConstructorValidationError');
    var Yl = [
        'datasources',
        'datasourceUrl',
        'errorFormat',
        'adapter',
        'log',
        'transactionOptions',
        'omit',
        '__internal',
      ],
      zl = ['pretty', 'colorless', 'minimal'],
      Zl = ['info', 'query', 'warn', 'error'],
      Jm = {
        datasources: (e, { datasourceNames: t }) => {
          if (e) {
            if (typeof e != 'object' || Array.isArray(e))
              throw new N(
                `Invalid value ${JSON.stringify(e)} for "datasources" provided to PrismaClient constructor`,
              );
            for (let [n, r] of Object.entries(e)) {
              if (!t.includes(n))
                throw new N(
                  `Unknown datasource ${n} provided to PrismaClient constructor.${Bt(n, t) || ` Available datasources: ${t.join(', ')}`}`,
                );
              if (typeof r != 'object' || Array.isArray(r))
                throw new N(`Invalid value ${JSON.stringify(e)} for datasource "${n}" provided to PrismaClient constructor.
It should have this form: { url: "CONNECTION_STRING" }`);
              if (r && typeof r == 'object')
                for (let [t, i] of Object.entries(r)) {
                  if (t !== 'url')
                    throw new N(`Invalid value ${JSON.stringify(e)} for datasource "${n}" provided to PrismaClient constructor.
It should have this form: { url: "CONNECTION_STRING" }`);
                  if (typeof i != 'string')
                    throw new N(`Invalid value ${JSON.stringify(i)} for datasource "${n}" provided to PrismaClient constructor.
It should have this form: { url: "CONNECTION_STRING" }`);
                }
            }
          }
        },
        adapter: (e, t) => {
          if (!e && ht(t.generator) === 'client')
            throw new N(
              'Using engine type "client" requires a driver adapter to be provided to PrismaClient constructor.',
            );
          if (e !== null) {
            if (e === void 0)
              throw new N(
                '"adapter" property must not be undefined, use null to conditionally disable driver adapters.',
              );
            if (!$n(t).includes('driverAdapters'))
              throw new N(
                '"adapter" property can only be provided to PrismaClient constructor when "driverAdapters" preview feature is enabled.',
              );
            if (ht(t.generator) === 'binary')
              throw new N(
                'Cannot use a driver adapter with the "binary" Query Engine. Please use the "library" Query Engine.',
              );
          }
        },
        datasourceUrl: (e) => {
          if (typeof e < 'u' && typeof e != 'string')
            throw new N(`Invalid value ${JSON.stringify(e)} for "datasourceUrl" provided to PrismaClient constructor.
Expected string or undefined.`);
        },
        errorFormat: (e) => {
          if (e) {
            if (typeof e != 'string')
              throw new N(
                `Invalid value ${JSON.stringify(e)} for "errorFormat" provided to PrismaClient constructor.`,
              );
            if (!zl.includes(e))
              throw new N(
                `Invalid errorFormat ${e} provided to PrismaClient constructor.${Bt(e, zl)}`,
              );
          }
        },
        log: (e) => {
          if (!e) return;
          if (!Array.isArray(e))
            throw new N(
              `Invalid value ${JSON.stringify(e)} for "log" provided to PrismaClient constructor.`,
            );
          function t(e) {
            if (typeof e == 'string' && !Zl.includes(e))
              throw new N(
                `Invalid log level "${e}" provided to PrismaClient constructor.${Bt(e, Zl)}`,
              );
          }
          for (let n of e) {
            t(n);
            let e = {
              level: t,
              emit: (e) => {
                let t = ['stdout', 'event'];
                if (!t.includes(e)) {
                  let n = Bt(e, t);
                  throw new N(
                    `Invalid value ${JSON.stringify(e)} for "emit" in logLevel provided to PrismaClient constructor.${n}`,
                  );
                }
              },
            };
            if (n && typeof n == 'object')
              for (let [t, r] of Object.entries(n))
                if (e[t]) e[t](r);
                else
                  throw new N(
                    `Invalid property ${t} for "log" provided to PrismaClient constructor`,
                  );
          }
        },
        transactionOptions: (e) => {
          if (!e) return;
          let t = e.maxWait;
          if (t != null && t <= 0)
            throw new N(
              `Invalid value ${t} for maxWait in "transactionOptions" provided to PrismaClient constructor. maxWait needs to be greater than 0`,
            );
          let n = e.timeout;
          if (n != null && n <= 0)
            throw new N(
              `Invalid value ${n} for timeout in "transactionOptions" provided to PrismaClient constructor. timeout needs to be greater than 0`,
            );
        },
        omit: (e, t) => {
          if (typeof e != 'object') throw new N('"omit" option is expected to be an object.');
          if (e === null) throw new N('"omit" option can not be `null`');
          let n = [];
          for (let [r, i] of Object.entries(e)) {
            let e = Hm(r, t.runtimeDataModel);
            if (!e) {
              n.push({
                kind: 'UnknownModel',
                modelKey: r,
              });
              continue;
            }
            for (let [t, a] of Object.entries(i)) {
              let i = e.fields.find((e) => e.name === t);
              if (!i) {
                n.push({
                  kind: 'UnknownField',
                  modelKey: r,
                  fieldName: t,
                });
                continue;
              }
              if (i.relationName) {
                n.push({
                  kind: 'RelationInOmit',
                  modelKey: r,
                  fieldName: t,
                });
                continue;
              }
              typeof a != 'boolean' &&
                n.push({
                  kind: 'InvalidFieldValue',
                  modelKey: r,
                  fieldName: t,
                });
            }
          }
          if (n.length > 0) throw new N(Km(e, n));
        },
        __internal: (e) => {
          if (!e) return;
          let t = ['debug', 'engine', 'configOverride'];
          if (typeof e != 'object')
            throw new N(
              `Invalid value ${JSON.stringify(e)} for "__internal" to PrismaClient constructor`,
            );
          for (let [n] of Object.entries(e))
            if (!t.includes(n)) {
              let e = Bt(n, t);
              throw new N(
                `Invalid property ${JSON.stringify(n)} for "__internal" provided to PrismaClient constructor.${e}`,
              );
            }
        },
      };
    function tu(e, t) {
      for (let [n, r] of Object.entries(e)) {
        if (!Yl.includes(n))
          throw new N(`Unknown property ${n} provided to PrismaClient constructor.${Bt(n, Yl)}`);
        Jm[n](r, t);
      }
      if (e.datasourceUrl && e.datasources)
        throw new N(
          'Can not use "datasourceUrl" and "datasources" options at the same time. Pick one of them',
        );
    }
    function Bt(e, t) {
      if (t.length === 0 || typeof e != 'string') return '';
      let n = Wm(e, t);
      return n ? ` Did you mean "${n}"?` : '';
    }
    function Wm(e, t) {
      if (t.length === 0) return null;
      let n = t.map((t) => ({
        value: t,
        distance: (0, eu.default)(e, t),
      }));
      n.sort((e, t) => (e.distance < t.distance ? -1 : 1));
      let r = n[0];
      return r.distance < 3 ? r.value : null;
    }
    function Hm(e, t) {
      return Xl(t.models, e) ?? Xl(t.types, e);
    }
    function Xl(e, t) {
      let n = Object.keys(e).find((e) => xt(e) === t);
      if (n) return e[n];
    }
    function Km(e, t) {
      let n = It(e);
      for (let e of t)
        switch (e.kind) {
          case 'UnknownModel':
            (n.arguments.getField(e.modelKey)?.markAsError(),
              n.addErrorMessage(() => `Unknown model name: ${e.modelKey}.`));
            break;
          case 'UnknownField':
            (n.arguments.getDeepField([e.modelKey, e.fieldName])?.markAsError(),
              n.addErrorMessage(
                () => `Model "${e.modelKey}" does not have a field named "${e.fieldName}".`,
              ));
            break;
          case 'RelationInOmit':
            (n.arguments.getDeepField([e.modelKey, e.fieldName])?.markAsError(),
              n.addErrorMessage(
                () =>
                  'Relations are already excluded by default and can not be specified in "omit".',
              ));
            break;
          case 'InvalidFieldValue':
            (n.arguments.getDeepFieldValue([e.modelKey, e.fieldName])?.markAsError(),
              n.addErrorMessage(() => 'Omit field option value must be a boolean.'));
            break;
        }
      let { message: r, args: i } = xn(n, 'colorless');
      return `Error validating "omit" option:

${i}

${r}`;
    }
    function ru(e) {
      return e.length === 0
        ? Promise.resolve([])
        : new Promise((t, n) => {
            let r = Array(e.length),
              i = null,
              a = !1,
              o = 0,
              s = () => {
                a || (o++, o === e.length && ((a = !0), i ? n(i) : t(r)));
              },
              c = (e) => {
                a || ((a = !0), n(e));
              };
            for (let t = 0; t < e.length; t++)
              e[t].then(
                (e) => {
                  ((r[t] = e), s());
                },
                (e) => {
                  if (!Vn(e)) {
                    c(e);
                    return;
                  }
                  e.batchRequestIdx === t ? c(e) : ((i ||= e), s());
                },
              );
          });
    }
    var tt = F('prisma:client');
    typeof globalThis == 'object' && (globalThis.NODE_CLIENT = !0);
    var Ym = {
        requestArgsToMiddlewareArgs: (e) => e,
        middlewareArgsToRequestArgs: (e) => e,
      },
      zm = Symbol.for('prisma.client.transaction.id'),
      Zm = {
        id: 0,
        nextId() {
          return ++this.id;
        },
      };
    function lu(e) {
      class t {
        constructor(t) {
          ((this._originalClient = this),
            (this._middlewares = new qn()),
            (this._createPrismaPromise = wo()),
            (this.$metrics = new kt(this)),
            (this.$extends = Ua),
            (e = t?.__internal?.configOverride?.(e) ?? e),
            rl(e),
            t && tu(t, e));
          let n = new su.EventEmitter().on('error', () => {});
          ((this._extensions = Ot.empty()),
            (this._previewFeatures = $n(e)),
            (this._clientVersion = e.clientVersion ?? Kl),
            (this._activeProvider = e.activeProvider),
            (this._globalOmit = t?.omit),
            (this._tracingHelper = jl()));
          let r = {
              rootEnvPath:
                e.relativeEnvPaths.rootEnvPath &&
                Nr.default.resolve(e.dirname, e.relativeEnvPaths.rootEnvPath),
              schemaEnvPath:
                e.relativeEnvPaths.schemaEnvPath &&
                Nr.default.resolve(e.dirname, e.relativeEnvPaths.schemaEnvPath),
            },
            i;
          if (t?.adapter) {
            i = Hn(t.adapter);
            let n = e.activeProvider === 'postgresql' ? 'postgres' : e.activeProvider;
            if (i.provider !== n)
              throw new T(
                `The Driver Adapter \`${i.adapterName}\`, based on \`${i.provider}\`, is not compatible with the provider \`${n}\` specified in the Prisma schema.`,
                this._clientVersion,
              );
            if (t.datasources || t.datasourceUrl !== void 0)
              throw new T(
                'Custom datasource configuration is not compatible with Prisma Driver Adapters. Please define the database connection string directly in the Driver Adapter configuration.',
                this._clientVersion,
              );
          }
          let a = (!i && Zt(r, { conflictCheck: 'none' })) || e.injectableEdgeEnv?.();
          try {
            let r = t ?? {},
              o = r.__internal ?? {},
              s = o.debug === !0;
            s && F.enable('prisma:client');
            let c = Nr.default.resolve(e.dirname, e.relativePath);
            (au.default.existsSync(c) || (c = e.dirname),
              tt('dirname', e.dirname),
              tt('relativePath', e.relativePath),
              tt('cwd', c));
            let l = o.engine || {};
            if (
              ((this._errorFormat = r.errorFormat
                ? r.errorFormat
                : process.env.NODE_ENV === 'production'
                  ? 'minimal'
                  : (process.env.NO_COLOR, 'colorless')),
              (this._runtimeDataModel = e.runtimeDataModel),
              (this._engineConfig = {
                cwd: c,
                dirname: e.dirname,
                enableDebugLogs: s,
                allowTriggerPanic: l.allowTriggerPanic,
                datamodelPath: Nr.default.join(e.dirname, e.filename ?? 'schema.prisma'),
                prismaPath: l.binaryPath ?? void 0,
                engineEndpoint: l.endpoint,
                generator: e.generator,
                showColors: this._errorFormat === 'pretty',
                logLevel: r.log && Ul(r.log),
                logQueries:
                  r.log &&
                  !!(typeof r.log == 'string'
                    ? r.log === 'query'
                    : r.log.find((e) =>
                        typeof e == 'string' ? e === 'query' : e.level === 'query',
                      )),
                env: a?.parsed ?? {},
                flags: [],
                engineWasm: e.engineWasm,
                compilerWasm: e.compilerWasm,
                clientVersion: e.clientVersion,
                engineVersion: e.engineVersion,
                previewFeatures: this._previewFeatures,
                activeProvider: e.activeProvider,
                inlineSchema: e.inlineSchema,
                overrideDatasources: nl(r, e.datasourceNames),
                inlineDatasources: e.inlineDatasources,
                inlineSchemaHash: e.inlineSchemaHash,
                tracingHelper: this._tracingHelper,
                transactionOptions: {
                  maxWait: r.transactionOptions?.maxWait ?? 2e3,
                  timeout: r.transactionOptions?.timeout ?? 5e3,
                  isolationLevel: r.transactionOptions?.isolationLevel,
                },
                logEmitter: n,
                isBundled: e.isBundled,
                adapter: i,
              }),
              (this._accelerateEngineConfig = {
                ...this._engineConfig,
                accelerateUtils: {
                  resolveDatasourceUrl: Ft,
                  getBatchRequestPayload: Dt,
                  prismaGraphQLToJSError: Nt,
                  PrismaClientUnknownRequestError: B,
                  PrismaClientInitializationError: T,
                  PrismaClientKnownRequestError: ee,
                  debug: F('prisma:client:accelerateEngine'),
                  engineVersion: iu.version,
                  clientVersion: e.clientVersion,
                },
              }),
              tt('clientVersion', e.clientVersion),
              (this._engine = Il(e, this._engineConfig)),
              (this._requestHandler = new Un(this, n)),
              r.log)
            )
              for (let e of r.log) {
                let t = typeof e == 'string' ? e : e.emit === 'stdout' ? e.level : null;
                t &&
                  this.$on(t, (e) => {
                    rr.log(`${rr.tags[t] ?? ''}`, e.message || e.query);
                  });
              }
          } catch (e) {
            throw ((e.clientVersion = this._clientVersion), e);
          }
          return (this._appliedParent = br(this));
        }
        get [Symbol.toStringTag]() {
          return 'PrismaClient';
        }
        $use(e) {
          this._middlewares.use(e);
        }
        $on(e, t) {
          e === 'beforeExit'
            ? this._engine.onBeforeExit(t)
            : e && this._engineConfig.logEmitter.on(e, t);
        }
        $connect() {
          try {
            return this._engine.start();
          } catch (e) {
            throw ((e.clientVersion = this._clientVersion), e);
          }
        }
        async $disconnect() {
          try {
            await this._engine.stop();
          } catch (e) {
            throw ((e.clientVersion = this._clientVersion), e);
          } finally {
            Fo();
          }
        }
        $executeRawInternal(e, t, n, r) {
          let i = this._activeProvider;
          return this._request({
            action: 'executeRaw',
            args: n,
            transaction: e,
            clientMethod: t,
            argsMapper: Eo({
              clientMethod: t,
              activeProvider: i,
            }),
            callsite: Ze(this._errorFormat),
            dataPath: [],
            middlewareArgsMapper: r,
          });
        }
        $executeRaw(e, ...t) {
          return this._createPrismaPromise((n) => {
            if (e.raw !== void 0 || e.sql !== void 0) {
              let [r, i] = nu(e, t);
              return (
                bo(
                  this._activeProvider,
                  r.text,
                  r.values,
                  Array.isArray(e) ? 'prisma.$executeRaw`<SQL>`' : 'prisma.$executeRaw(sql`<SQL>`)',
                ),
                this.$executeRawInternal(n, '$executeRaw', r, i)
              );
            }
            throw new te(
              "`$executeRaw` is a tag function, please use it like the following:\n```\nconst result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`\n```\n\nOr read our docs at https://www.prisma.io/docs/concepts/components/prisma-client/raw-database-access#executeraw\n",
              { clientVersion: this._clientVersion },
            );
          });
        }
        $executeRawUnsafe(e, ...t) {
          return this._createPrismaPromise(
            (n) => (
              bo(this._activeProvider, e, t, 'prisma.$executeRawUnsafe(<SQL>, [...values])'),
              this.$executeRawInternal(n, '$executeRawUnsafe', [e, ...t])
            ),
          );
        }
        $runCommandRaw(t) {
          if (e.activeProvider !== 'mongodb')
            throw new te(
              `The ${e.activeProvider} provider does not support $runCommandRaw. Use the mongodb provider.`,
              { clientVersion: this._clientVersion },
            );
          return this._createPrismaPromise((e) =>
            this._request({
              args: t,
              clientMethod: '$runCommandRaw',
              dataPath: [],
              action: 'runCommandRaw',
              argsMapper: Ol,
              callsite: Ze(this._errorFormat),
              transaction: e,
            }),
          );
        }
        async $queryRawInternal(e, t, n, r) {
          let i = this._activeProvider;
          return this._request({
            action: 'queryRaw',
            args: n,
            transaction: e,
            clientMethod: t,
            argsMapper: Eo({
              clientMethod: t,
              activeProvider: i,
            }),
            callsite: Ze(this._errorFormat),
            dataPath: [],
            middlewareArgsMapper: r,
          });
        }
        $queryRaw(e, ...t) {
          return this._createPrismaPromise((n) => {
            if (e.raw !== void 0 || e.sql !== void 0)
              return this.$queryRawInternal(n, '$queryRaw', ...nu(e, t));
            throw new te(
              "`$queryRaw` is a tag function, please use it like the following:\n```\nconst result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`\n```\n\nOr read our docs at https://www.prisma.io/docs/concepts/components/prisma-client/raw-database-access#queryraw\n",
              { clientVersion: this._clientVersion },
            );
          });
        }
        $queryRawTyped(e) {
          return this._createPrismaPromise((t) => {
            if (!this._hasPreviewFlag('typedSql'))
              throw new te(
                '`typedSql` preview feature must be enabled in order to access $queryRawTyped API',
                { clientVersion: this._clientVersion },
              );
            return this.$queryRawInternal(t, '$queryRawTyped', e);
          });
        }
        $queryRawUnsafe(e, ...t) {
          return this._createPrismaPromise((n) =>
            this.$queryRawInternal(n, '$queryRawUnsafe', [e, ...t]),
          );
        }
        _transactionWithArray({ promises: e, options: t }) {
          let n = Zm.nextId(),
            r = Bl(e.length);
          return ru(
            e.map((e, i) => {
              if (e?.[Symbol.toStringTag] !== 'PrismaPromise')
                throw Error(
                  'All elements of the array need to be Prisma Client promises. Hint: Please make sure you are not awaiting the Prisma client calls you intended to pass in the $transaction function.',
                );
              let a = t?.isolationLevel ?? this._engineConfig.transactionOptions.isolationLevel,
                o = {
                  kind: 'batch',
                  id: n,
                  index: i,
                  isolationLevel: a,
                  lock: r,
                };
              return e.requestTransaction?.(o) ?? e;
            }),
          );
        }
        async _transactionWithCallback({ callback: e, options: t }) {
          let n = { traceparent: this._tracingHelper.getTraceParent() },
            r = {
              maxWait: t?.maxWait ?? this._engineConfig.transactionOptions.maxWait,
              timeout: t?.timeout ?? this._engineConfig.transactionOptions.timeout,
              isolationLevel:
                t?.isolationLevel ?? this._engineConfig.transactionOptions.isolationLevel,
            },
            i = await this._engine.transaction('start', n, r),
            a;
          try {
            let t = {
              kind: 'itx',
              ...i,
            };
            ((a = await e(this._createItxClient(t))),
              await this._engine.transaction('commit', n, i));
          } catch (e) {
            throw (await this._engine.transaction('rollback', n, i).catch(() => {}), e);
          }
          return a;
        }
        _createItxClient(e) {
          return ye(
            br(
              ye(Ba(this), [
                ie('_appliedParent', () => this._appliedParent._createItxClient(e)),
                ie('_createPrismaPromise', () => wo(e)),
                ie(zm, () => e.id),
              ]),
            ),
            [_t(Fl)],
          );
        }
        $transaction(e, t) {
          let n;
          return (
            (n =
              typeof e == 'function'
                ? this._engineConfig.adapter?.adapterName === '@prisma/adapter-d1'
                  ? () => {
                      throw Error(
                        'Cloudflare D1 does not support interactive transactions. We recommend you to refactor your queries with that limitation in mind, and use batch transactions with `prisma.$transactions([])` where applicable.',
                      );
                    }
                  : () =>
                      this._transactionWithCallback({
                        callback: e,
                        options: t,
                      })
                : () =>
                    this._transactionWithArray({
                      promises: e,
                      options: t,
                    })),
            this._tracingHelper.runInChildSpan(
              {
                name: 'transaction',
                attributes: { method: '$transaction' },
              },
              n,
            )
          );
        }
        _request(e) {
          e.otelParentCtx = this._tracingHelper.getActiveContext();
          let t = e.middlewareArgsMapper ?? Ym,
            n = {
              args: t.requestArgsToMiddlewareArgs(e.args),
              dataPath: e.dataPath,
              runInTransaction: !!e.transaction,
              action: e.action,
              model: e.model,
            },
            r = {
              middleware: {
                name: 'middleware',
                middleware: !0,
                attributes: { method: '$use' },
                active: !1,
              },
              operation: {
                name: 'operation',
                attributes: {
                  method: n.action,
                  model: n.model,
                  name: n.model ? `${n.model}.${n.action}` : n.action,
                },
              },
            },
            i = -1,
            a = async (n) => {
              let o = this._middlewares.get(++i);
              if (o)
                return this._tracingHelper.runInChildSpan(r.middleware, (e) =>
                  o(n, (t) => (e?.end(), a(t))),
                );
              let { runInTransaction: s, args: c, ...l } = n,
                u = {
                  ...e,
                  ...l,
                };
              (c && (u.args = t.middlewareArgsToRequestArgs(c)),
                e.transaction !== void 0 && s === !1 && delete u.transaction);
              let d = await Ya(this, u);
              return u.model
                ? Ja({
                    result: d,
                    modelName: u.model,
                    args: u.args,
                    extensions: this._extensions,
                    runtimeDataModel: this._runtimeDataModel,
                    globalOmit: this._globalOmit,
                  })
                : d;
            };
          return this._tracingHelper.runInChildSpan(r.operation, () =>
            new ou.AsyncResource('prisma-client-request').runInAsyncScope(() => a(n)),
          );
        }
        async _executeRequest({
          args: e,
          clientMethod: t,
          dataPath: n,
          callsite: r,
          action: i,
          model: a,
          argsMapper: o,
          transaction: s,
          unpacker: c,
          otelParentCtx: l,
          customDataProxyFetch: u,
        }) {
          try {
            e = o ? o(e) : e;
            let d = this._tracingHelper.runInChildSpan({ name: 'serialize' }, () =>
              Cn({
                modelName: a,
                runtimeDataModel: this._runtimeDataModel,
                action: i,
                args: e,
                clientMethod: t,
                callsite: r,
                extensions: this._extensions,
                errorFormat: this._errorFormat,
                clientVersion: this._clientVersion,
                previewFeatures: this._previewFeatures,
                globalOmit: this._globalOmit,
              }),
            );
            return (
              F.enabled('prisma:client') &&
                (tt('Prisma Client call:'),
                tt(`prisma.${t}(${ka(e)})`),
                tt('Generated request:'),
                tt(JSON.stringify(d, null, 2) + '\n')),
              s?.kind === 'batch' && (await s.lock),
              this._requestHandler.request({
                protocolQuery: d,
                modelName: a,
                action: i,
                clientMethod: t,
                dataPath: n,
                callsite: r,
                args: e,
                extensions: this._extensions,
                transaction: s,
                unpacker: c,
                otelParentCtx: l,
                otelChildCtx: this._tracingHelper.getActiveContext(),
                globalOmit: this._globalOmit,
                customDataProxyFetch: u,
              })
            );
          } catch (e) {
            throw ((e.clientVersion = this._clientVersion), e);
          }
        }
        _hasPreviewFlag(e) {
          return !!this._engineConfig.previewFeatures?.includes(e);
        }
        $applyPendingMigrations() {
          return this._engine.applyPendingMigrations();
        }
      }
      return t;
    }
    function nu(e, t) {
      return Xm(e) ? [new ae(e, t), $l] : [e, ql];
    }
    function Xm(e) {
      return Array.isArray(e) && Array.isArray(e.raw);
    }
    var ef = /* @__PURE__ */ new Set([
      'toJSON',
      '$$typeof',
      'asymmetricMatch',
      Symbol.iterator,
      Symbol.toStringTag,
      Symbol.isConcatSpreadable,
      Symbol.toPrimitive,
    ]);
    function uu(e) {
      return new Proxy(e, {
        get(e, t) {
          if (t in e) return e[t];
          if (!ef.has(t)) throw TypeError(`Invalid enum value: ${String(t)}`);
        },
      });
    }
    function cu(e) {
      Zt(e, { conflictCheck: 'warn' });
    }
    0 &&
      (module.exports = {
        Debug,
        Decimal,
        Extensions,
        MetricsClient,
        PrismaClientInitializationError,
        PrismaClientKnownRequestError,
        PrismaClientRustPanicError,
        PrismaClientUnknownRequestError,
        PrismaClientValidationError,
        Public,
        Sql,
        createParam,
        defineDmmfProperty,
        deserializeJsonResponse,
        deserializeRawResult,
        dmmfToRuntimeDataModel,
        empty,
        getPrismaClient,
        getRuntime,
        join,
        makeStrictEnum,
        makeTypedQueryFactory,
        objectEnumValues,
        raw,
        serializeJsonQuery,
        skip,
        sqltag,
        warnEnvConflicts,
        warnOnce,
      });
  }),
  require_client = /* @__PURE__ */ __commonJSMin((e) => {
    Object.defineProperty(e, '__esModule', { value: !0 });
    var {
        PrismaClientKnownRequestError: t,
        PrismaClientUnknownRequestError: n,
        PrismaClientRustPanicError: r,
        PrismaClientInitializationError: i,
        PrismaClientValidationError: a,
        getPrismaClient: o,
        sqltag: s,
        empty: c,
        join: l,
        raw: u,
        skip: d,
        Decimal: f,
        Debug: p,
        objectEnumValues: h,
        makeStrictEnum: g,
        Extensions: v,
        warnOnce: C,
        defineDmmfProperty: D,
        Public: O,
        getRuntime: k,
        createParam: A,
      } = require_library(),
      P = {};
    ((e.Prisma = P),
      (e.$Enums = {}),
      (P.prismaVersion = {
        client: '6.4.1',
        engine: 'a9055b89e58b4b5bfb59600785423b1db3d0e75d',
      }),
      (P.PrismaClientKnownRequestError = t),
      (P.PrismaClientUnknownRequestError = n),
      (P.PrismaClientRustPanicError = r),
      (P.PrismaClientInitializationError = i),
      (P.PrismaClientValidationError = a),
      (P.Decimal = f),
      (P.sql = s),
      (P.empty = c),
      (P.join = l),
      (P.raw = u),
      (P.validator = O.validator),
      (P.getExtensionContext = v.getExtensionContext),
      (P.defineExtension = v.defineExtension),
      (P.DbNull = h.instances.DbNull),
      (P.JsonNull = h.instances.JsonNull),
      (P.AnyNull = h.instances.AnyNull),
      (P.NullTypes = {
        DbNull: h.classes.DbNull,
        JsonNull: h.classes.JsonNull,
        AnyNull: h.classes.AnyNull,
      }));
    var L = __require('path');
    ((e.Prisma.TransactionIsolationLevel = g({ Serializable: 'Serializable' })),
      (e.Prisma.UserScalarFieldEnum = {
        id: 'id',
        name: 'name',
        email: 'email',
        passwordHash: 'passwordHash',
        roleId: 'roleId',
        active: 'active',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
        lastOnlineAuth: 'lastOnlineAuth',
      }),
      (e.Prisma.RoleScalarFieldEnum = {
        id: 'id',
        name: 'name',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.PermissionScalarFieldEnum = {
        id: 'id',
        name: 'name',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.RolePermissionScalarFieldEnum = {
        id: 'id',
        roleId: 'roleId',
        permissionId: 'permissionId',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.CategoryScalarFieldEnum = {
        id: 'id',
        name: 'name',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.ProductScalarFieldEnum = {
        id: 'id',
        sku: 'sku',
        barcode: 'barcode',
        name: 'name',
        description: 'description',
        pricePurchase: 'pricePurchase',
        priceSale: 'priceSale',
        stockCurrent: 'stockCurrent',
        stockMin: 'stockMin',
        active: 'active',
        categoryId: 'categoryId',
        supplierId: 'supplierId',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.SupplierScalarFieldEnum = {
        id: 'id',
        name: 'name',
        contact: 'contact',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.CustomerScalarFieldEnum = {
        id: 'id',
        name: 'name',
        email: 'email',
        telephone: 'telephone',
        debt: 'debt',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.SaleScalarFieldEnum = {
        id: 'id',
        saleNumber: 'saleNumber',
        date: 'date',
        userId: 'userId',
        customerId: 'customerId',
        subtotal: 'subtotal',
        discount: 'discount',
        tax: 'tax',
        total: 'total',
        status: 'status',
        amountPaid: 'amountPaid',
        paymentMethod: 'paymentMethod',
        operationId: 'operationId',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.SaleItemScalarFieldEnum = {
        id: 'id',
        saleId: 'saleId',
        productId: 'productId',
        quantity: 'quantity',
        unitPrice: 'unitPrice',
        discount: 'discount',
        subTotal: 'subTotal',
        operationId: 'operationId',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.PaymentScalarFieldEnum = {
        id: 'id',
        saleId: 'saleId',
        amount: 'amount',
        method: 'method',
        reference: 'reference',
        status: 'status',
        receivedBy: 'receivedBy',
        operationId: 'operationId',
        date: 'date',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.ReceiptScalarFieldEnum = {
        id: 'id',
        saleId: 'saleId',
        receiptNumber: 'receiptNumber',
        pdfPath: 'pdfPath',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.PurchaseScalarFieldEnum = {
        id: 'id',
        date: 'date',
        supplierId: 'supplierId',
        userId: 'userId',
        totalStatus: 'totalStatus',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.PurchaseItemScalarFieldEnum = {
        id: 'id',
        purchaseId: 'purchaseId',
        productId: 'productId',
        quantity: 'quantity',
        unitCost: 'unitCost',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.StockMovementScalarFieldEnum = {
        id: 'id',
        productId: 'productId',
        type: 'type',
        quantity: 'quantity',
        previousStock: 'previousStock',
        newStock: 'newStock',
        reason: 'reason',
        referenceType: 'referenceType',
        referenceId: 'referenceId',
        operationId: 'operationId',
        userId: 'userId',
        date: 'date',
        metadata: 'metadata',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.ExpenseCategoryScalarFieldEnum = {
        id: 'id',
        name: 'name',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.ExpenseScalarFieldEnum = {
        id: 'id',
        categoryId: 'categoryId',
        amount: 'amount',
        description: 'description',
        date: 'date',
        userId: 'userId',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.AuditLogScalarFieldEnum = {
        id: 'id',
        userId: 'userId',
        action: 'action',
        details: 'details',
        timestamp: 'timestamp',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.SettingsScalarFieldEnum = {
        id: 'id',
        key: 'key',
        value: 'value',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
        deletedAt: 'deletedAt',
        syncedAt: 'syncedAt',
      }),
      (e.Prisma.SyncQueueScalarFieldEnum = {
        id: 'id',
        entity: 'entity',
        entityId: 'entityId',
        operation: 'operation',
        payload: 'payload',
        status: 'status',
        error: 'error',
        retryCount: 'retryCount',
        lastAttemptAt: 'lastAttemptAt',
        nextRetryAt: 'nextRetryAt',
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
      }),
      (e.Prisma.SortOrder = {
        asc: 'asc',
        desc: 'desc',
      }),
      (e.Prisma.NullsOrder = {
        first: 'first',
        last: 'last',
      }),
      (e.Prisma.ModelName = {
        User: 'User',
        Role: 'Role',
        Permission: 'Permission',
        RolePermission: 'RolePermission',
        Category: 'Category',
        Product: 'Product',
        Supplier: 'Supplier',
        Customer: 'Customer',
        Sale: 'Sale',
        SaleItem: 'SaleItem',
        Payment: 'Payment',
        Receipt: 'Receipt',
        Purchase: 'Purchase',
        PurchaseItem: 'PurchaseItem',
        StockMovement: 'StockMovement',
        ExpenseCategory: 'ExpenseCategory',
        Expense: 'Expense',
        AuditLog: 'AuditLog',
        Settings: 'Settings',
        SyncQueue: 'SyncQueue',
      }));
    var R = {
        generator: {
          name: 'client',
          provider: {
            fromEnvVar: null,
            value: 'prisma-client-js',
          },
          output: {
            value:
              'C:\\Users\\emman\\OneDrive\\Bureau\\QuincaStock Pro\\node_modules\\@prisma\\client',
            fromEnvVar: null,
          },
          config: { engineType: 'library' },
          binaryTargets: [
            {
              fromEnvVar: null,
              value: 'windows',
              native: !0,
            },
          ],
          previewFeatures: [],
          sourceFilePath:
            'C:\\Users\\emman\\OneDrive\\Bureau\\QuincaStock Pro\\prisma\\schema.prisma',
        },
        relativeEnvPaths: {
          rootEnvPath: null,
          schemaEnvPath: '../../../.env',
        },
        relativePath: '../../../prisma',
        clientVersion: '6.4.1',
        engineVersion: 'a9055b89e58b4b5bfb59600785423b1db3d0e75d',
        datasourceNames: ['db'],
        activeProvider: 'sqlite',
        inlineDatasources: {
          db: {
            url: {
              fromEnvVar: 'DATABASE_URL',
              value: null,
            },
          },
        },
        inlineSchema:
          'generator client {\n  provider = "prisma-client-js"\n}\n\ndatasource db {\n  provider = "sqlite"\n  url      = env("DATABASE_URL")\n}\n\nmodel User {\n  id             String    @id @default(uuid())\n  name           String\n  email          String    @unique\n  passwordHash   String\n  roleId         String\n  active         Boolean   @default(true)\n  createdAt      DateTime  @default(now())\n  updatedAt      DateTime  @updatedAt\n  deletedAt      DateTime?\n  syncedAt       DateTime?\n  lastOnlineAuth DateTime?\n\n  role       Role            @relation(fields: [roleId], references: [id])\n  stockMoves StockMovement[]\n  sales      Sale[]\n  purchases  Purchase[]\n  expenses   Expense[]\n  auditLogs  AuditLog[]\n}\n\nmodel Role {\n  id        String    @id @default(uuid())\n  name      String    @unique // e.g. ADMIN, CASHIER\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n\n  users       User[]\n  permissions RolePermission[]\n}\n\nmodel Permission {\n  id        String    @id @default(uuid())\n  name      String    @unique // e.g. sales:create\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n\n  roles RolePermission[]\n}\n\nmodel RolePermission {\n  id           String    @id @default(uuid())\n  roleId       String\n  permissionId String\n  createdAt    DateTime  @default(now())\n  updatedAt    DateTime  @updatedAt\n  deletedAt    DateTime?\n  syncedAt     DateTime?\n\n  role       Role       @relation(fields: [roleId], references: [id], onDelete: Cascade)\n  permission Permission @relation(fields: [permissionId], references: [id], onDelete: Cascade)\n\n  @@unique([roleId, permissionId])\n}\n\nmodel Category {\n  id        String    @id @default(uuid())\n  name      String    @unique\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n\n  products Product[]\n}\n\nmodel Product {\n  id            String    @id @default(uuid())\n  sku           String    @unique\n  barcode       String?   @unique\n  name          String\n  description   String?\n  pricePurchase Float\n  priceSale     Float\n  stockCurrent  Int       @default(0)\n  stockMin      Int       @default(5)\n  active        Boolean   @default(true)\n  categoryId    String\n  supplierId    String?\n  createdAt     DateTime  @default(now())\n  updatedAt     DateTime  @updatedAt\n  deletedAt     DateTime?\n  syncedAt      DateTime?\n\n  category      Category        @relation(fields: [categoryId], references: [id])\n  supplier      Supplier?       @relation(fields: [supplierId], references: [id])\n  saleItems     SaleItem[]\n  purchaseItems PurchaseItem[]\n  stockMoves    StockMovement[]\n}\n\nmodel Supplier {\n  id        String    @id @default(uuid())\n  name      String\n  contact   String?\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n\n  products  Product[]\n  purchases Purchase[]\n}\n\nmodel Customer {\n  id        String    @id @default(uuid())\n  name      String\n  email     String?\n  telephone String?\n  debt      Float     @default(0)\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n\n  sales Sale[]\n}\n\nmodel Sale {\n  id            String    @id @default(uuid())\n  saleNumber    String    @unique\n  date          DateTime  @default(now())\n  userId        String\n  customerId    String?\n  subtotal      Float\n  discount      Float     @default(0)\n  tax           Float     @default(0)\n  total         Float\n  status        String    @default("COMPLETED")\n  amountPaid    Float\n  paymentMethod String\n  operationId   String    @unique\n  createdAt     DateTime  @default(now())\n  updatedAt     DateTime  @updatedAt\n  deletedAt     DateTime?\n  syncedAt      DateTime?\n\n  user     User       @relation(fields: [userId], references: [id])\n  customer Customer?  @relation(fields: [customerId], references: [id])\n  items    SaleItem[]\n  payment  Payment?\n  receipt  Receipt?\n}\n\nmodel SaleItem {\n  id          String    @id @default(uuid())\n  saleId      String\n  productId   String\n  quantity    Int\n  unitPrice   Float\n  discount    Float     @default(0)\n  subTotal    Float\n  operationId String    @unique\n  createdAt   DateTime  @default(now())\n  updatedAt   DateTime  @updatedAt\n  deletedAt   DateTime?\n  syncedAt    DateTime?\n\n  sale    Sale    @relation(fields: [saleId], references: [id], onDelete: Cascade)\n  product Product @relation(fields: [productId], references: [id])\n}\n\nmodel Payment {\n  id          String    @id @default(uuid())\n  saleId      String    @unique\n  amount      Float\n  method      String\n  reference   String?\n  status      String    @default("COMPLETED")\n  receivedBy  String\n  operationId String    @unique\n  date        DateTime  @default(now())\n  createdAt   DateTime  @default(now())\n  updatedAt   DateTime  @updatedAt\n  deletedAt   DateTime?\n  syncedAt    DateTime?\n\n  sale Sale @relation(fields: [saleId], references: [id], onDelete: Cascade)\n}\n\nmodel Receipt {\n  id            String    @id @default(uuid())\n  saleId        String    @unique\n  receiptNumber String    @unique\n  pdfPath       String?\n  createdAt     DateTime  @default(now())\n  updatedAt     DateTime  @updatedAt\n  deletedAt     DateTime?\n  syncedAt      DateTime?\n\n  sale Sale @relation(fields: [saleId], references: [id], onDelete: Cascade)\n}\n\nmodel Purchase {\n  id          String    @id @default(uuid())\n  date        DateTime  @default(now())\n  supplierId  String\n  userId      String\n  totalStatus String // e.g. PENDING, RECEIVED\n  createdAt   DateTime  @default(now())\n  updatedAt   DateTime  @updatedAt\n  deletedAt   DateTime?\n  syncedAt    DateTime?\n\n  supplier Supplier       @relation(fields: [supplierId], references: [id])\n  user     User           @relation(fields: [userId], references: [id])\n  items    PurchaseItem[]\n}\n\nmodel PurchaseItem {\n  id         String    @id @default(uuid())\n  purchaseId String\n  productId  String\n  quantity   Int\n  unitCost   Float\n  createdAt  DateTime  @default(now())\n  updatedAt  DateTime  @updatedAt\n  deletedAt  DateTime?\n  syncedAt   DateTime?\n\n  purchase Purchase @relation(fields: [purchaseId], references: [id], onDelete: Cascade)\n  product  Product  @relation(fields: [productId], references: [id])\n}\n\nmodel StockMovement {\n  id            String    @id @default(uuid())\n  productId     String\n  type          String // INITIAL, PURCHASE, SALE, ADJUSTMENT_IN, ADJUSTMENT_OUT, RETURN, DAMAGE, LOSS, TRANSFER_IN, TRANSFER_OUT\n  quantity      Int\n  previousStock Int\n  newStock      Int\n  reason        String?\n  referenceType String? // ex: "SALE", "PURCHASE"\n  referenceId   String? // ex: saleId\n  operationId   String    @unique // Clé d\'idempotence pour Supabase (évite doublons sur retry)\n  userId        String\n  date          DateTime  @default(now())\n  metadata      String? // JSON additionnel si besoin\n  createdAt     DateTime  @default(now())\n  updatedAt     DateTime  @updatedAt\n  deletedAt     DateTime?\n  syncedAt      DateTime?\n\n  product Product @relation(fields: [productId], references: [id])\n  user    User    @relation(fields: [userId], references: [id])\n}\n\nmodel ExpenseCategory {\n  id        String    @id @default(uuid())\n  name      String    @unique\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n\n  expenses Expense[]\n}\n\nmodel Expense {\n  id          String    @id @default(uuid())\n  categoryId  String\n  amount      Float\n  description String?\n  date        DateTime  @default(now())\n  userId      String\n  createdAt   DateTime  @default(now())\n  updatedAt   DateTime  @updatedAt\n  deletedAt   DateTime?\n  syncedAt    DateTime?\n\n  category ExpenseCategory @relation(fields: [categoryId], references: [id])\n  user     User            @relation(fields: [userId], references: [id])\n}\n\nmodel AuditLog {\n  id        String    @id @default(uuid())\n  userId    String\n  action    String\n  details   String?\n  timestamp DateTime  @default(now())\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n\n  user User @relation(fields: [userId], references: [id])\n}\n\nmodel Settings {\n  id        String    @id @default(uuid())\n  key       String    @unique\n  value     String\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n}\n\n// ---------------------------------------------------------\n// SYNC ENGINE OUTBOX\n// ---------------------------------------------------------\nmodel SyncQueue {\n  id            String    @id @default(uuid())\n  entity        String // e.g. "Product", "Sale"\n  entityId      String // UUID of the modified entity\n  operation     String // "INSERT", "UPDATE", "DELETE"\n  payload       String // JSON stringified payload\n  status        String    @default("PENDING") // "PENDING", "PROCESSING", "DONE", "ERROR"\n  error         String? // Error message if status === "ERROR"\n  retryCount    Int       @default(0)\n  lastAttemptAt DateTime?\n  nextRetryAt   DateTime?\n  createdAt     DateTime  @default(now())\n  updatedAt     DateTime  @updatedAt\n}\n',
        inlineSchemaHash: '87fab60158f0edb795e1b1193c675cee582541a73b0f7e48ae53299dbdf5b5ed',
        copyEngine: !0,
      },
      z = __require('fs');
    if (((R.dirname = __dirname), !z.existsSync(L.join(__dirname, 'schema.prisma')))) {
      let e = ['node_modules/.prisma/client', '.prisma/client'],
        t = e.find((e) => z.existsSync(L.join(process.cwd(), e, 'schema.prisma'))) ?? e[0];
      ((R.dirname = L.join(process.cwd(), t)), (R.isBundled = !0));
    }
    ((R.runtimeDataModel = JSON.parse(
      '{"models":{"User":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"email","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"passwordHash","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"roleId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"active","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Boolean","nativeType":null,"default":true,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"lastOnlineAuth","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"role","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Role","nativeType":null,"relationName":"RoleToUser","relationFromFields":["roleId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"stockMoves","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"StockMovement","nativeType":null,"relationName":"StockMovementToUser","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"sales","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Sale","nativeType":null,"relationName":"SaleToUser","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"purchases","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Purchase","nativeType":null,"relationName":"PurchaseToUser","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"expenses","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Expense","nativeType":null,"relationName":"ExpenseToUser","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"auditLogs","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"AuditLog","nativeType":null,"relationName":"AuditLogToUser","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Role":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"users","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"User","nativeType":null,"relationName":"RoleToUser","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"permissions","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"RolePermission","nativeType":null,"relationName":"RoleToRolePermission","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Permission":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"roles","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"RolePermission","nativeType":null,"relationName":"PermissionToRolePermission","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"RolePermission":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"roleId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"permissionId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"role","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Role","nativeType":null,"relationName":"RoleToRolePermission","relationFromFields":["roleId"],"relationToFields":["id"],"relationOnDelete":"Cascade","isGenerated":false,"isUpdatedAt":false},{"name":"permission","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Permission","nativeType":null,"relationName":"PermissionToRolePermission","relationFromFields":["permissionId"],"relationToFields":["id"],"relationOnDelete":"Cascade","isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[["roleId","permissionId"]],"uniqueIndexes":[{"name":null,"fields":["roleId","permissionId"]}],"isGenerated":false},"Category":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"products","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Product","nativeType":null,"relationName":"CategoryToProduct","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Product":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"sku","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"barcode","kind":"scalar","isList":false,"isRequired":false,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"description","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"pricePurchase","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"priceSale","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"stockCurrent","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Int","nativeType":null,"default":0,"isGenerated":false,"isUpdatedAt":false},{"name":"stockMin","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Int","nativeType":null,"default":5,"isGenerated":false,"isUpdatedAt":false},{"name":"active","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Boolean","nativeType":null,"default":true,"isGenerated":false,"isUpdatedAt":false},{"name":"categoryId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"supplierId","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"category","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Category","nativeType":null,"relationName":"CategoryToProduct","relationFromFields":["categoryId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"supplier","kind":"object","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Supplier","nativeType":null,"relationName":"ProductToSupplier","relationFromFields":["supplierId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"saleItems","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"SaleItem","nativeType":null,"relationName":"ProductToSaleItem","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"purchaseItems","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"PurchaseItem","nativeType":null,"relationName":"ProductToPurchaseItem","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"stockMoves","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"StockMovement","nativeType":null,"relationName":"ProductToStockMovement","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Supplier":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"contact","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"products","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Product","nativeType":null,"relationName":"ProductToSupplier","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"purchases","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Purchase","nativeType":null,"relationName":"PurchaseToSupplier","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Customer":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"email","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"telephone","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"debt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Float","nativeType":null,"default":0,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"sales","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Sale","nativeType":null,"relationName":"CustomerToSale","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Sale":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"saleNumber","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"date","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"userId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"customerId","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"subtotal","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"discount","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Float","nativeType":null,"default":0,"isGenerated":false,"isUpdatedAt":false},{"name":"tax","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Float","nativeType":null,"default":0,"isGenerated":false,"isUpdatedAt":false},{"name":"total","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"status","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":"COMPLETED","isGenerated":false,"isUpdatedAt":false},{"name":"amountPaid","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"paymentMethod","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"operationId","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"user","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"User","nativeType":null,"relationName":"SaleToUser","relationFromFields":["userId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"customer","kind":"object","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Customer","nativeType":null,"relationName":"CustomerToSale","relationFromFields":["customerId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"items","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"SaleItem","nativeType":null,"relationName":"SaleToSaleItem","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"payment","kind":"object","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Payment","nativeType":null,"relationName":"PaymentToSale","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"receipt","kind":"object","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Receipt","nativeType":null,"relationName":"ReceiptToSale","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"SaleItem":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"saleId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"productId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"quantity","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Int","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"unitPrice","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"discount","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Float","nativeType":null,"default":0,"isGenerated":false,"isUpdatedAt":false},{"name":"subTotal","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"operationId","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"sale","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Sale","nativeType":null,"relationName":"SaleToSaleItem","relationFromFields":["saleId"],"relationToFields":["id"],"relationOnDelete":"Cascade","isGenerated":false,"isUpdatedAt":false},{"name":"product","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Product","nativeType":null,"relationName":"ProductToSaleItem","relationFromFields":["productId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Payment":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"saleId","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"amount","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"method","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"reference","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"status","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":"COMPLETED","isGenerated":false,"isUpdatedAt":false},{"name":"receivedBy","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"operationId","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"date","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"sale","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Sale","nativeType":null,"relationName":"PaymentToSale","relationFromFields":["saleId"],"relationToFields":["id"],"relationOnDelete":"Cascade","isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Receipt":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"saleId","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"receiptNumber","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"pdfPath","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"sale","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Sale","nativeType":null,"relationName":"ReceiptToSale","relationFromFields":["saleId"],"relationToFields":["id"],"relationOnDelete":"Cascade","isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Purchase":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"date","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"supplierId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"userId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"totalStatus","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"supplier","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Supplier","nativeType":null,"relationName":"PurchaseToSupplier","relationFromFields":["supplierId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"user","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"User","nativeType":null,"relationName":"PurchaseToUser","relationFromFields":["userId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"items","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"PurchaseItem","nativeType":null,"relationName":"PurchaseToPurchaseItem","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"PurchaseItem":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"purchaseId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"productId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"quantity","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Int","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"unitCost","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"purchase","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Purchase","nativeType":null,"relationName":"PurchaseToPurchaseItem","relationFromFields":["purchaseId"],"relationToFields":["id"],"relationOnDelete":"Cascade","isGenerated":false,"isUpdatedAt":false},{"name":"product","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Product","nativeType":null,"relationName":"ProductToPurchaseItem","relationFromFields":["productId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"StockMovement":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"productId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"type","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"quantity","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Int","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"previousStock","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Int","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"newStock","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Int","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"reason","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"referenceType","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"referenceId","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"operationId","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"userId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"date","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"metadata","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"product","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Product","nativeType":null,"relationName":"ProductToStockMovement","relationFromFields":["productId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"user","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"User","nativeType":null,"relationName":"StockMovementToUser","relationFromFields":["userId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"ExpenseCategory":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"expenses","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Expense","nativeType":null,"relationName":"ExpenseToExpenseCategory","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Expense":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"categoryId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"amount","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"description","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"date","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"userId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"category","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"ExpenseCategory","nativeType":null,"relationName":"ExpenseToExpenseCategory","relationFromFields":["categoryId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"user","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"User","nativeType":null,"relationName":"ExpenseToUser","relationFromFields":["userId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"AuditLog":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"userId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"action","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"details","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"timestamp","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"user","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"User","nativeType":null,"relationName":"AuditLogToUser","relationFromFields":["userId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Settings":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"key","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"value","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"SyncQueue":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"entity","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"entityId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"operation","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"payload","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"status","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":"PENDING","isGenerated":false,"isUpdatedAt":false},{"name":"error","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"retryCount","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Int","nativeType":null,"default":0,"isGenerated":false,"isUpdatedAt":false},{"name":"lastAttemptAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"nextRetryAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false}},"enums":{},"types":{}}',
    )),
      D(e.Prisma, R.runtimeDataModel),
      (R.engineWasm = void 0),
      (R.compilerWasm = void 0));
    var { warnEnvConflicts: U } = require_library();
    (U({
      rootEnvPath:
        R.relativeEnvPaths.rootEnvPath && L.resolve(R.dirname, R.relativeEnvPaths.rootEnvPath),
      schemaEnvPath:
        R.relativeEnvPaths.schemaEnvPath && L.resolve(R.dirname, R.relativeEnvPaths.schemaEnvPath),
    }),
      (e.PrismaClient = o(R)),
      Object.assign(e, P),
      L.join(__dirname, 'query_engine-windows.dll.node'),
      L.join(process.cwd(), 'node_modules/.prisma/client/query_engine-windows.dll.node'),
      L.join(__dirname, 'schema.prisma'),
      L.join(process.cwd(), 'node_modules/.prisma/client/schema.prisma'));
  }),
  require_default$1 = /* @__PURE__ */ __commonJSMin((e, t) => {
    t.exports = { ...require_client() };
  }),
  require_default = /* @__PURE__ */ __commonJSMin((e, t) => {
    t.exports = { ...require_default$1() };
  }),
  prisma_exports = /* @__PURE__ */ __exportAll({ prisma: () => prisma }),
  import_default = require_default(),
  dbPath = app.isPackaged
    ? path.join(app.getPath('userData'), 'database.db')
    : path.join(process.cwd(), 'dev.db'),
  prisma = new import_default.PrismaClient({ datasourceUrl: `file:${dbPath}` });
//#endregion
export { __toESM as i, prisma_exports as n, __commonJSMin as r, prisma as t };
