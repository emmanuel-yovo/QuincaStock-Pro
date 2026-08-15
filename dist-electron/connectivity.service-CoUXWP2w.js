import { createRequire } from 'node:module';
import { app } from 'electron';
import path from 'node:path';
import { EventEmitter } from 'events';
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
          oe,
          U,
          ue,
          fe = r.constructor,
          G = r.s == i.s ? 1 : -1,
          J = r.d,
          Z = i.d;
        if (!J || !J[0] || !Z || !Z[0])
          return new fe(
            !r.s || !i.s || (J ? Z && J[0] == Z[0] : !Z)
              ? NaN
              : (J && J[0] == 0) || !Z
                ? G * 0
                : G / 0,
          );
        for (
          c ? ((p = 1), (u = r.e - i.e)) : ((c = ge), (p = b), (u = re(r.e / p) - re(i.e / p))),
            U = Z.length,
            z = J.length,
            C = new fe(G),
            D = C.d = [],
            d = 0;
          Z[d] == (J[d] || 0);
          d++
        );
        if (
          (Z[d] > (J[d] || 0) && u--,
          a == null
            ? ((P = a = fe.precision), (o = fe.rounding))
            : (P = s ? a + (r.e - i.e) + 1 : a),
          P < 0)
        )
          (D.push(1), (h = !0));
        else {
          if (((P = (P / p + 2) | 0), (d = 0), U == 1)) {
            for (f = 0, Z = Z[0], P++; (d < z || f) && P--; d++)
              ((L = f * c + (J[d] || 0)), (D[d] = (L / Z) | 0), (f = (L % Z) | 0));
            h = f || d < z;
          } else {
            for (
              f = (c / (Z[0] + 1)) | 0,
                f > 1 && ((Z = e(Z, f, c)), (J = e(J, f, c)), (U = Z.length), (z = J.length)),
                R = U,
                O = J.slice(0, U),
                k = O.length;
              k < U;
            )
              O[k++] = 0;
            ((ue = Z.slice()), ue.unshift(0), (oe = Z[0]), Z[1] >= c / 2 && ++oe);
            do
              ((f = 0),
                (l = t(Z, O, U, k)),
                l < 0
                  ? ((A = O[0]),
                    U != k && (A = A * c + (O[1] || 0)),
                    (f = (A / oe) | 0),
                    f > 1
                      ? (f >= c && (f = c - 1),
                        (g = e(Z, f, c)),
                        (v = g.length),
                        (k = O.length),
                        (l = t(g, O, v, k)),
                        l == 1 && (f--, n(g, U < v ? ue : Z, v, c)))
                      : (f == 0 && (l = f = 1), (g = Z.slice())),
                    (v = g.length),
                    v < k && g.unshift(0),
                    n(O, g, k, c),
                    l == -1 &&
                      ((k = O.length),
                      (l = t(Z, O, U, k)),
                      l < 1 && (f++, n(O, U < k ? ue : Z, k, c))),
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
      (e.Prisma.CompanySettingsScalarFieldEnum = {
        id: 'id',
        companyName: 'companyName',
        logo: 'logo',
        address: 'address',
        city: 'city',
        country: 'country',
        phone: 'phone',
        email: 'email',
        taxNumber: 'taxNumber',
        currency: 'currency',
        receiptFooter: 'receiptFooter',
        receiptHeader: 'receiptHeader',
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
        CompanySettings: 'CompanySettings',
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
          'generator client {\n  provider = "prisma-client-js"\n}\n\ndatasource db {\n  provider = "sqlite"\n  url      = env("DATABASE_URL")\n}\n\nmodel User {\n  id             String    @id @default(uuid())\n  name           String\n  email          String    @unique\n  passwordHash   String\n  roleId         String\n  active         Boolean   @default(true)\n  createdAt      DateTime  @default(now())\n  updatedAt      DateTime  @updatedAt\n  deletedAt      DateTime?\n  syncedAt       DateTime?\n  lastOnlineAuth DateTime?\n\n  role       Role            @relation(fields: [roleId], references: [id])\n  stockMoves StockMovement[]\n  sales      Sale[]\n  purchases  Purchase[]\n  expenses   Expense[]\n  auditLogs  AuditLog[]\n}\n\nmodel Role {\n  id        String    @id @default(uuid())\n  name      String    @unique // e.g. ADMIN, CASHIER\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n\n  users       User[]\n  permissions RolePermission[]\n}\n\nmodel Permission {\n  id        String    @id @default(uuid())\n  name      String    @unique // e.g. sales:create\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n\n  roles RolePermission[]\n}\n\nmodel RolePermission {\n  id           String    @id @default(uuid())\n  roleId       String\n  permissionId String\n  createdAt    DateTime  @default(now())\n  updatedAt    DateTime  @updatedAt\n  deletedAt    DateTime?\n  syncedAt     DateTime?\n\n  role       Role       @relation(fields: [roleId], references: [id], onDelete: Cascade)\n  permission Permission @relation(fields: [permissionId], references: [id], onDelete: Cascade)\n\n  @@unique([roleId, permissionId])\n}\n\nmodel Category {\n  id        String    @id @default(uuid())\n  name      String    @unique\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n\n  products Product[]\n}\n\nmodel Product {\n  id            String    @id @default(uuid())\n  sku           String    @unique\n  barcode       String?   @unique\n  name          String\n  description   String?\n  pricePurchase Float\n  priceSale     Float\n  stockCurrent  Int       @default(0)\n  stockMin      Int       @default(5)\n  active        Boolean   @default(true)\n  categoryId    String\n  supplierId    String?\n  createdAt     DateTime  @default(now())\n  updatedAt     DateTime  @updatedAt\n  deletedAt     DateTime?\n  syncedAt      DateTime?\n\n  category      Category        @relation(fields: [categoryId], references: [id])\n  supplier      Supplier?       @relation(fields: [supplierId], references: [id])\n  saleItems     SaleItem[]\n  purchaseItems PurchaseItem[]\n  stockMoves    StockMovement[]\n}\n\nmodel Supplier {\n  id        String    @id @default(uuid())\n  name      String\n  contact   String?\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n\n  products  Product[]\n  purchases Purchase[]\n}\n\nmodel Customer {\n  id        String    @id @default(uuid())\n  name      String\n  email     String?\n  telephone String?\n  debt      Float     @default(0)\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n\n  sales Sale[]\n}\n\nmodel Sale {\n  id            String    @id @default(uuid())\n  saleNumber    String    @unique\n  date          DateTime  @default(now())\n  userId        String\n  customerId    String?\n  subtotal      Float\n  discount      Float     @default(0)\n  tax           Float     @default(0)\n  total         Float\n  status        String    @default("COMPLETED")\n  amountPaid    Float\n  paymentMethod String\n  operationId   String    @unique\n  createdAt     DateTime  @default(now())\n  updatedAt     DateTime  @updatedAt\n  deletedAt     DateTime?\n  syncedAt      DateTime?\n\n  user     User       @relation(fields: [userId], references: [id])\n  customer Customer?  @relation(fields: [customerId], references: [id])\n  items    SaleItem[]\n  payment  Payment?\n  receipt  Receipt?\n}\n\nmodel SaleItem {\n  id          String    @id @default(uuid())\n  saleId      String\n  productId   String\n  quantity    Int\n  unitPrice   Float\n  discount    Float     @default(0)\n  subTotal    Float\n  operationId String    @unique\n  createdAt   DateTime  @default(now())\n  updatedAt   DateTime  @updatedAt\n  deletedAt   DateTime?\n  syncedAt    DateTime?\n\n  sale    Sale    @relation(fields: [saleId], references: [id], onDelete: Cascade)\n  product Product @relation(fields: [productId], references: [id])\n}\n\nmodel Payment {\n  id          String    @id @default(uuid())\n  saleId      String    @unique\n  amount      Float\n  method      String\n  reference   String?\n  status      String    @default("COMPLETED")\n  receivedBy  String\n  operationId String    @unique\n  date        DateTime  @default(now())\n  createdAt   DateTime  @default(now())\n  updatedAt   DateTime  @updatedAt\n  deletedAt   DateTime?\n  syncedAt    DateTime?\n\n  sale Sale @relation(fields: [saleId], references: [id], onDelete: Cascade)\n}\n\nmodel Receipt {\n  id            String    @id @default(uuid())\n  saleId        String    @unique\n  receiptNumber String    @unique\n  pdfPath       String?\n  createdAt     DateTime  @default(now())\n  updatedAt     DateTime  @updatedAt\n  deletedAt     DateTime?\n  syncedAt      DateTime?\n\n  sale Sale @relation(fields: [saleId], references: [id], onDelete: Cascade)\n}\n\nmodel Purchase {\n  id          String    @id @default(uuid())\n  date        DateTime  @default(now())\n  supplierId  String\n  userId      String\n  totalStatus String // e.g. PENDING, RECEIVED\n  createdAt   DateTime  @default(now())\n  updatedAt   DateTime  @updatedAt\n  deletedAt   DateTime?\n  syncedAt    DateTime?\n\n  supplier Supplier       @relation(fields: [supplierId], references: [id])\n  user     User           @relation(fields: [userId], references: [id])\n  items    PurchaseItem[]\n}\n\nmodel PurchaseItem {\n  id         String    @id @default(uuid())\n  purchaseId String\n  productId  String\n  quantity   Int\n  unitCost   Float\n  createdAt  DateTime  @default(now())\n  updatedAt  DateTime  @updatedAt\n  deletedAt  DateTime?\n  syncedAt   DateTime?\n\n  purchase Purchase @relation(fields: [purchaseId], references: [id], onDelete: Cascade)\n  product  Product  @relation(fields: [productId], references: [id])\n}\n\nmodel StockMovement {\n  id            String    @id @default(uuid())\n  productId     String\n  type          String // INITIAL, PURCHASE, SALE, ADJUSTMENT_IN, ADJUSTMENT_OUT, RETURN, DAMAGE, LOSS, TRANSFER_IN, TRANSFER_OUT\n  quantity      Int\n  previousStock Int\n  newStock      Int\n  reason        String?\n  referenceType String? // ex: "SALE", "PURCHASE"\n  referenceId   String? // ex: saleId\n  operationId   String    @unique // Clé d\'idempotence pour Supabase (évite doublons sur retry)\n  userId        String\n  date          DateTime  @default(now())\n  metadata      String? // JSON additionnel si besoin\n  createdAt     DateTime  @default(now())\n  updatedAt     DateTime  @updatedAt\n  deletedAt     DateTime?\n  syncedAt      DateTime?\n\n  product Product @relation(fields: [productId], references: [id])\n  user    User    @relation(fields: [userId], references: [id])\n}\n\nmodel ExpenseCategory {\n  id        String    @id @default(uuid())\n  name      String    @unique\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n\n  expenses Expense[]\n}\n\nmodel Expense {\n  id          String    @id @default(uuid())\n  categoryId  String\n  amount      Float\n  description String?\n  date        DateTime  @default(now())\n  userId      String\n  createdAt   DateTime  @default(now())\n  updatedAt   DateTime  @updatedAt\n  deletedAt   DateTime?\n  syncedAt    DateTime?\n\n  category ExpenseCategory @relation(fields: [categoryId], references: [id])\n  user     User            @relation(fields: [userId], references: [id])\n}\n\nmodel AuditLog {\n  id        String    @id @default(uuid())\n  userId    String\n  action    String\n  details   String?\n  timestamp DateTime  @default(now())\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n\n  user User @relation(fields: [userId], references: [id])\n}\n\nmodel CompanySettings {\n  id            String    @id @default(uuid())\n  companyName   String\n  logo          String?\n  address       String?\n  city          String?\n  country       String?\n  phone         String?\n  email         String?\n  taxNumber     String?\n  currency      String    @default("FCFA")\n  receiptFooter String?\n  receiptHeader String?\n  createdAt     DateTime  @default(now())\n  updatedAt     DateTime  @updatedAt\n  deletedAt     DateTime?\n  syncedAt      DateTime?\n}\n\nmodel Settings {\n  id        String    @id @default(uuid())\n  key       String    @unique\n  value     String\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  deletedAt DateTime?\n  syncedAt  DateTime?\n}\n\n// ---------------------------------------------------------\n// SYNC ENGINE OUTBOX\n// ---------------------------------------------------------\nmodel SyncQueue {\n  id            String    @id @default(uuid())\n  entity        String // e.g. "Product", "Sale"\n  entityId      String // UUID of the modified entity\n  operation     String // "INSERT", "UPDATE", "DELETE"\n  payload       String // JSON stringified payload\n  status        String    @default("PENDING") // "PENDING", "PROCESSING", "DONE", "ERROR"\n  error         String? // Error message if status === "ERROR"\n  retryCount    Int       @default(0)\n  lastAttemptAt DateTime?\n  nextRetryAt   DateTime?\n  createdAt     DateTime  @default(now())\n  updatedAt     DateTime  @updatedAt\n}\n',
        inlineSchemaHash: '76b17daae533bbd543db1914bdaef403769a7316e18f3582b2d616023c986645',
        copyEngine: !0,
      },
      z = __require('fs');
    if (((R.dirname = __dirname), !z.existsSync(L.join(__dirname, 'schema.prisma')))) {
      let e = ['node_modules/.prisma/client', '.prisma/client'],
        t = e.find((e) => z.existsSync(L.join(process.cwd(), e, 'schema.prisma'))) ?? e[0];
      ((R.dirname = L.join(process.cwd(), t)), (R.isBundled = !0));
    }
    ((R.runtimeDataModel = JSON.parse(
      '{"models":{"User":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"email","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"passwordHash","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"roleId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"active","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Boolean","nativeType":null,"default":true,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"lastOnlineAuth","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"role","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Role","nativeType":null,"relationName":"RoleToUser","relationFromFields":["roleId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"stockMoves","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"StockMovement","nativeType":null,"relationName":"StockMovementToUser","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"sales","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Sale","nativeType":null,"relationName":"SaleToUser","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"purchases","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Purchase","nativeType":null,"relationName":"PurchaseToUser","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"expenses","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Expense","nativeType":null,"relationName":"ExpenseToUser","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"auditLogs","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"AuditLog","nativeType":null,"relationName":"AuditLogToUser","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Role":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"users","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"User","nativeType":null,"relationName":"RoleToUser","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"permissions","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"RolePermission","nativeType":null,"relationName":"RoleToRolePermission","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Permission":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"roles","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"RolePermission","nativeType":null,"relationName":"PermissionToRolePermission","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"RolePermission":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"roleId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"permissionId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"role","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Role","nativeType":null,"relationName":"RoleToRolePermission","relationFromFields":["roleId"],"relationToFields":["id"],"relationOnDelete":"Cascade","isGenerated":false,"isUpdatedAt":false},{"name":"permission","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Permission","nativeType":null,"relationName":"PermissionToRolePermission","relationFromFields":["permissionId"],"relationToFields":["id"],"relationOnDelete":"Cascade","isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[["roleId","permissionId"]],"uniqueIndexes":[{"name":null,"fields":["roleId","permissionId"]}],"isGenerated":false},"Category":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"products","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Product","nativeType":null,"relationName":"CategoryToProduct","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Product":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"sku","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"barcode","kind":"scalar","isList":false,"isRequired":false,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"description","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"pricePurchase","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"priceSale","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"stockCurrent","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Int","nativeType":null,"default":0,"isGenerated":false,"isUpdatedAt":false},{"name":"stockMin","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Int","nativeType":null,"default":5,"isGenerated":false,"isUpdatedAt":false},{"name":"active","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Boolean","nativeType":null,"default":true,"isGenerated":false,"isUpdatedAt":false},{"name":"categoryId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"supplierId","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"category","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Category","nativeType":null,"relationName":"CategoryToProduct","relationFromFields":["categoryId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"supplier","kind":"object","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Supplier","nativeType":null,"relationName":"ProductToSupplier","relationFromFields":["supplierId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"saleItems","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"SaleItem","nativeType":null,"relationName":"ProductToSaleItem","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"purchaseItems","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"PurchaseItem","nativeType":null,"relationName":"ProductToPurchaseItem","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"stockMoves","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"StockMovement","nativeType":null,"relationName":"ProductToStockMovement","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Supplier":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"contact","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"products","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Product","nativeType":null,"relationName":"ProductToSupplier","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"purchases","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Purchase","nativeType":null,"relationName":"PurchaseToSupplier","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Customer":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"email","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"telephone","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"debt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Float","nativeType":null,"default":0,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"sales","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Sale","nativeType":null,"relationName":"CustomerToSale","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Sale":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"saleNumber","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"date","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"userId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"customerId","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"subtotal","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"discount","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Float","nativeType":null,"default":0,"isGenerated":false,"isUpdatedAt":false},{"name":"tax","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Float","nativeType":null,"default":0,"isGenerated":false,"isUpdatedAt":false},{"name":"total","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"status","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":"COMPLETED","isGenerated":false,"isUpdatedAt":false},{"name":"amountPaid","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"paymentMethod","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"operationId","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"user","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"User","nativeType":null,"relationName":"SaleToUser","relationFromFields":["userId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"customer","kind":"object","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Customer","nativeType":null,"relationName":"CustomerToSale","relationFromFields":["customerId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"items","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"SaleItem","nativeType":null,"relationName":"SaleToSaleItem","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"payment","kind":"object","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Payment","nativeType":null,"relationName":"PaymentToSale","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false},{"name":"receipt","kind":"object","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Receipt","nativeType":null,"relationName":"ReceiptToSale","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"SaleItem":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"saleId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"productId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"quantity","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Int","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"unitPrice","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"discount","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Float","nativeType":null,"default":0,"isGenerated":false,"isUpdatedAt":false},{"name":"subTotal","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"operationId","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"sale","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Sale","nativeType":null,"relationName":"SaleToSaleItem","relationFromFields":["saleId"],"relationToFields":["id"],"relationOnDelete":"Cascade","isGenerated":false,"isUpdatedAt":false},{"name":"product","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Product","nativeType":null,"relationName":"ProductToSaleItem","relationFromFields":["productId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Payment":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"saleId","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"amount","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"method","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"reference","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"status","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":"COMPLETED","isGenerated":false,"isUpdatedAt":false},{"name":"receivedBy","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"operationId","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"date","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"sale","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Sale","nativeType":null,"relationName":"PaymentToSale","relationFromFields":["saleId"],"relationToFields":["id"],"relationOnDelete":"Cascade","isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Receipt":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"saleId","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"receiptNumber","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"pdfPath","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"sale","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Sale","nativeType":null,"relationName":"ReceiptToSale","relationFromFields":["saleId"],"relationToFields":["id"],"relationOnDelete":"Cascade","isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Purchase":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"date","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"supplierId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"userId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"totalStatus","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"supplier","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Supplier","nativeType":null,"relationName":"PurchaseToSupplier","relationFromFields":["supplierId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"user","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"User","nativeType":null,"relationName":"PurchaseToUser","relationFromFields":["userId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"items","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"PurchaseItem","nativeType":null,"relationName":"PurchaseToPurchaseItem","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"PurchaseItem":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"purchaseId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"productId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"quantity","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Int","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"unitCost","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"purchase","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Purchase","nativeType":null,"relationName":"PurchaseToPurchaseItem","relationFromFields":["purchaseId"],"relationToFields":["id"],"relationOnDelete":"Cascade","isGenerated":false,"isUpdatedAt":false},{"name":"product","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Product","nativeType":null,"relationName":"ProductToPurchaseItem","relationFromFields":["productId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"StockMovement":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"productId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"type","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"quantity","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Int","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"previousStock","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Int","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"newStock","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Int","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"reason","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"referenceType","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"referenceId","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"operationId","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"userId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"date","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"metadata","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"product","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Product","nativeType":null,"relationName":"ProductToStockMovement","relationFromFields":["productId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"user","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"User","nativeType":null,"relationName":"StockMovementToUser","relationFromFields":["userId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"ExpenseCategory":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"name","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"expenses","kind":"object","isList":true,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Expense","nativeType":null,"relationName":"ExpenseToExpenseCategory","relationFromFields":[],"relationToFields":[],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Expense":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"categoryId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"amount","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"Float","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"description","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"date","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"userId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"category","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"ExpenseCategory","nativeType":null,"relationName":"ExpenseToExpenseCategory","relationFromFields":["categoryId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false},{"name":"user","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"User","nativeType":null,"relationName":"ExpenseToUser","relationFromFields":["userId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"AuditLog":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"userId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":true,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"action","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"details","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"timestamp","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"user","kind":"object","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"User","nativeType":null,"relationName":"AuditLogToUser","relationFromFields":["userId"],"relationToFields":["id"],"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"CompanySettings":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"companyName","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"logo","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"address","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"city","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"country","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"phone","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"email","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"taxNumber","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"currency","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":"FCFA","isGenerated":false,"isUpdatedAt":false},{"name":"receiptFooter","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"receiptHeader","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"Settings":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"key","kind":"scalar","isList":false,"isRequired":true,"isUnique":true,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"value","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true},{"name":"deletedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"syncedAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false},"SyncQueue":{"dbName":null,"schema":null,"fields":[{"name":"id","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":true,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":{"name":"uuid","args":[4]},"isGenerated":false,"isUpdatedAt":false},{"name":"entity","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"entityId","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"operation","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"payload","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"status","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"String","nativeType":null,"default":"PENDING","isGenerated":false,"isUpdatedAt":false},{"name":"error","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"String","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"retryCount","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"Int","nativeType":null,"default":0,"isGenerated":false,"isUpdatedAt":false},{"name":"lastAttemptAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"nextRetryAt","kind":"scalar","isList":false,"isRequired":false,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":false},{"name":"createdAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":true,"type":"DateTime","nativeType":null,"default":{"name":"now","args":[]},"isGenerated":false,"isUpdatedAt":false},{"name":"updatedAt","kind":"scalar","isList":false,"isRequired":true,"isUnique":false,"isId":false,"isReadOnly":false,"hasDefaultValue":false,"type":"DateTime","nativeType":null,"isGenerated":false,"isUpdatedAt":true}],"primaryKey":null,"uniqueFields":[],"uniqueIndexes":[],"isGenerated":false}},"enums":{},"types":{}}',
    )),
      D(e.Prisma, R.runtimeDataModel),
      (R.engineWasm = void 0),
      (R.compilerWasm = void 0));
    var { warnEnvConflicts: oe } = require_library();
    (oe({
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
  prisma = new import_default.PrismaClient({ datasourceUrl: `file:${dbPath}` }),
  EXTRACTOR_KEY = Symbol.for('@supabase/supabase-js.traceContextExtractor');
function getTraceContextExtractor() {
  return globalThis[EXTRACTOR_KEY];
}
//#endregion
//#region node_modules/tslib/tslib.js
var require_tslib = /* @__PURE__ */ __commonJSMin((e, t) => {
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
      oe,
      U,
      ue,
      fe,
      G,
      J,
      Z,
      Oe;
    ((function (e) {
      var n =
        typeof global == 'object'
          ? global
          : typeof self == 'object'
            ? self
            : typeof this == 'object'
              ? this
              : {};
      typeof define == 'function' && define.amd
        ? define('tslib', ['exports'], function (t) {
            e(r(n, r(t)));
          })
        : typeof t == 'object' && typeof t.exports == 'object'
          ? e(r(n, r(t.exports)))
          : e(r(n));
      function r(e, t) {
        return (
          e !== n &&
            (typeof Object.create == 'function'
              ? Object.defineProperty(e, '__esModule', { value: !0 })
              : (e.__esModule = !0)),
          function (n, r) {
            return (e[n] = t ? t(n, r) : r);
          }
        );
      }
    })(function (e) {
      var t =
        Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array &&
          function (e, t) {
            e.__proto__ = t;
          }) ||
        function (e, t) {
          for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
        };
      ((n = function (e, n) {
        if (typeof n != 'function' && n !== null)
          throw TypeError('Class extends value ' + String(n) + ' is not a constructor or null');
        t(e, n);
        function r() {
          this.constructor = e;
        }
        e.prototype = n === null ? Object.create(n) : ((r.prototype = n.prototype), new r());
      }),
        (r =
          Object.assign ||
          function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++)
              for (var i in ((t = arguments[n]), t))
                Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
            return e;
          }),
        (i = function (e, t) {
          var n = {};
          for (var r in e)
            Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
          if (e != null && typeof Object.getOwnPropertySymbols == 'function')
            for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
              t.indexOf(r[i]) < 0 &&
                Object.prototype.propertyIsEnumerable.call(e, r[i]) &&
                (n[r[i]] = e[r[i]]);
          return n;
        }),
        (a = function (e, t, n, r) {
          var i = arguments.length,
            a = i < 3 ? t : r === null ? (r = Object.getOwnPropertyDescriptor(t, n)) : r,
            o;
          if (typeof Reflect == 'object' && typeof Reflect.decorate == 'function')
            a = Reflect.decorate(e, t, n, r);
          else
            for (var s = e.length - 1; s >= 0; s--)
              (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
          return (i > 3 && a && Object.defineProperty(t, n, a), a);
        }),
        (o = function (e, t) {
          return function (n, r) {
            t(n, r, e);
          };
        }),
        (s = function (e, t, n, r, i, a) {
          function o(e) {
            if (e !== void 0 && typeof e != 'function') throw TypeError('Function expected');
            return e;
          }
          for (
            var s = r.kind,
              c = s === 'getter' ? 'get' : s === 'setter' ? 'set' : 'value',
              l = !t && e ? (r.static ? e : e.prototype) : null,
              u = t || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}),
              d,
              f = !1,
              p = n.length - 1;
            p >= 0;
            p--
          ) {
            var h = {};
            for (var g in r) h[g] = g === 'access' ? {} : r[g];
            for (var g in r.access) h.access[g] = r.access[g];
            h.addInitializer = function (e) {
              if (f) throw TypeError('Cannot add initializers after decoration has completed');
              a.push(o(e || null));
            };
            var v = (0, n[p])(
              s === 'accessor'
                ? {
                    get: u.get,
                    set: u.set,
                  }
                : u[c],
              h,
            );
            if (s === 'accessor') {
              if (v === void 0) continue;
              if (typeof v != 'object' || !v) throw TypeError('Object expected');
              ((d = o(v.get)) && (u.get = d),
                (d = o(v.set)) && (u.set = d),
                (d = o(v.init)) && i.unshift(d));
            } else (d = o(v)) && (s === 'field' ? i.unshift(d) : (u[c] = d));
          }
          (l && Object.defineProperty(l, r.name, u), (f = !0));
        }),
        (c = function (e, t, n) {
          for (var r = arguments.length > 2, i = 0; i < t.length; i++)
            n = r ? t[i].call(e, n) : t[i].call(e);
          return r ? n : void 0;
        }),
        (l = function (e) {
          return typeof e == 'symbol' ? e : `${e}`;
        }),
        (u = function (e, t, n) {
          return (
            typeof t == 'symbol' && (t = t.description ? `[${t.description}]` : ''),
            Object.defineProperty(e, 'name', {
              configurable: !0,
              value: n ? `${n} ${t}` : t,
            })
          );
        }),
        (d = function (e, t) {
          if (typeof Reflect == 'object' && typeof Reflect.metadata == 'function')
            return Reflect.metadata(e, t);
        }),
        (f = function (e, t, n, r) {
          function i(e) {
            return e instanceof n
              ? e
              : new n(function (t) {
                  t(e);
                });
          }
          return new (n ||= Promise)(function (n, a) {
            function o(e) {
              try {
                c(r.next(e));
              } catch (e) {
                a(e);
              }
            }
            function s(e) {
              try {
                c(r.throw(e));
              } catch (e) {
                a(e);
              }
            }
            function c(e) {
              e.done ? n(e.value) : i(e.value).then(o, s);
            }
            c((r = r.apply(e, t || [])).next());
          });
        }),
        (p = function (e, t) {
          var n = {
              label: 0,
              sent: function () {
                if (a[0] & 1) throw a[1];
                return a[1];
              },
              trys: [],
              ops: [],
            },
            r,
            i,
            a,
            o = Object.create((typeof Iterator == 'function' ? Iterator : Object).prototype);
          return (
            (o.next = s(0)),
            (o.throw = s(1)),
            (o.return = s(2)),
            typeof Symbol == 'function' &&
              (o[Symbol.iterator] = function () {
                return this;
              }),
            o
          );
          function s(e) {
            return function (t) {
              return c([e, t]);
            };
          }
          function c(s) {
            if (r) throw TypeError('Generator is already executing.');
            for (; o && ((o = 0), s[0] && (n = 0)), n;)
              try {
                if (
                  ((r = 1),
                  i &&
                    (a =
                      s[0] & 2
                        ? i.return
                        : s[0]
                          ? i.throw || ((a = i.return) && a.call(i), 0)
                          : i.next) &&
                    !(a = a.call(i, s[1])).done)
                )
                  return a;
                switch (((i = 0), a && (s = [s[0] & 2, a.value]), s[0])) {
                  case 0:
                  case 1:
                    a = s;
                    break;
                  case 4:
                    return (
                      n.label++,
                      {
                        value: s[1],
                        done: !1,
                      }
                    );
                  case 5:
                    (n.label++, (i = s[1]), (s = [0]));
                    continue;
                  case 7:
                    ((s = n.ops.pop()), n.trys.pop());
                    continue;
                  default:
                    if (
                      ((a = n.trys),
                      !(a = a.length > 0 && a[a.length - 1]) && (s[0] === 6 || s[0] === 2))
                    ) {
                      n = 0;
                      continue;
                    }
                    if (s[0] === 3 && (!a || (s[1] > a[0] && s[1] < a[3]))) {
                      n.label = s[1];
                      break;
                    }
                    if (s[0] === 6 && n.label < a[1]) {
                      ((n.label = a[1]), (a = s));
                      break;
                    }
                    if (a && n.label < a[2]) {
                      ((n.label = a[2]), n.ops.push(s));
                      break;
                    }
                    (a[2] && n.ops.pop(), n.trys.pop());
                    continue;
                }
                s = t.call(e, n);
              } catch (e) {
                ((s = [6, e]), (i = 0));
              } finally {
                r = a = 0;
              }
            if (s[0] & 5) throw s[1];
            return {
              value: s[0] ? s[1] : void 0,
              done: !0,
            };
          }
        }),
        (h = function (e, t) {
          for (var n in e)
            n !== 'default' && !Object.prototype.hasOwnProperty.call(t, n) && G(t, e, n);
        }),
        (G = Object.create
          ? function (e, t, n, r) {
              r === void 0 && (r = n);
              var i = Object.getOwnPropertyDescriptor(t, n);
              ((!i || ('get' in i ? !t.__esModule : i.writable || i.configurable)) &&
                (i = {
                  enumerable: !0,
                  get: function () {
                    return t[n];
                  },
                }),
                Object.defineProperty(e, r, i));
            }
          : function (e, t, n, r) {
              (r === void 0 && (r = n), (e[r] = t[n]));
            }),
        (g = function (e) {
          var t = typeof Symbol == 'function' && Symbol.iterator,
            n = t && e[t],
            r = 0;
          if (n) return n.call(e);
          if (e && typeof e.length == 'number')
            return {
              next: function () {
                return (
                  e && r >= e.length && (e = void 0),
                  {
                    value: e && e[r++],
                    done: !e,
                  }
                );
              },
            };
          throw TypeError(t ? 'Object is not iterable.' : 'Symbol.iterator is not defined.');
        }),
        (v = function (e, t) {
          var n = typeof Symbol == 'function' && e[Symbol.iterator];
          if (!n) return e;
          var r = n.call(e),
            i,
            a = [],
            o;
          try {
            for (; (t === void 0 || t-- > 0) && !(i = r.next()).done;) a.push(i.value);
          } catch (e) {
            o = { error: e };
          } finally {
            try {
              i && !i.done && (n = r.return) && n.call(r);
            } finally {
              if (o) throw o.error;
            }
          }
          return a;
        }),
        (C = function () {
          for (var e = [], t = 0; t < arguments.length; t++) e = e.concat(v(arguments[t]));
          return e;
        }),
        (D = function () {
          for (var e = 0, t = 0, n = arguments.length; t < n; t++) e += arguments[t].length;
          for (var r = Array(e), i = 0, t = 0; t < n; t++)
            for (var a = arguments[t], o = 0, s = a.length; o < s; o++, i++) r[i] = a[o];
          return r;
        }),
        (O = function (e, t, n) {
          if (n || arguments.length === 2)
            for (var r = 0, i = t.length, a; r < i; r++)
              (a || !(r in t)) && ((a ||= Array.prototype.slice.call(t, 0, r)), (a[r] = t[r]));
          return e.concat(a || Array.prototype.slice.call(t));
        }),
        (k = function (e) {
          return this instanceof k ? ((this.v = e), this) : new k(e);
        }),
        (A = function (e, t, n) {
          if (!Symbol.asyncIterator) throw TypeError('Symbol.asyncIterator is not defined.');
          var r = n.apply(e, t || []),
            i,
            a = [];
          return (
            (i = Object.create(
              (typeof AsyncIterator == 'function' ? AsyncIterator : Object).prototype,
            )),
            s('next'),
            s('throw'),
            s('return', o),
            (i[Symbol.asyncIterator] = function () {
              return this;
            }),
            i
          );
          function o(e) {
            return function (t) {
              return Promise.resolve(t).then(e, d);
            };
          }
          function s(e, t) {
            r[e] &&
              ((i[e] = function (t) {
                return new Promise(function (n, r) {
                  a.push([e, t, n, r]) > 1 || c(e, t);
                });
              }),
              t && (i[e] = t(i[e])));
          }
          function c(e, t) {
            try {
              l(r[e](t));
            } catch (e) {
              f(a[0][3], e);
            }
          }
          function l(e) {
            e.value instanceof k ? Promise.resolve(e.value.v).then(u, d) : f(a[0][2], e);
          }
          function u(e) {
            c('next', e);
          }
          function d(e) {
            c('throw', e);
          }
          function f(e, t) {
            (e(t), a.shift(), a.length && c(a[0][0], a[0][1]));
          }
        }),
        (P = function (e) {
          var t, n;
          return (
            (t = {}),
            r('next'),
            r('throw', function (e) {
              throw e;
            }),
            r('return'),
            (t[Symbol.iterator] = function () {
              return this;
            }),
            t
          );
          function r(r, i) {
            t[r] = e[r]
              ? function (t) {
                  return (n = !n)
                    ? {
                        value: k(e[r](t)),
                        done: !1,
                      }
                    : i
                      ? i(t)
                      : t;
                }
              : i;
          }
        }),
        (L = function (e) {
          if (!Symbol.asyncIterator) throw TypeError('Symbol.asyncIterator is not defined.');
          var t = e[Symbol.asyncIterator],
            n;
          return t
            ? t.call(e)
            : ((e = typeof g == 'function' ? g(e) : e[Symbol.iterator]()),
              (n = {}),
              r('next'),
              r('throw'),
              r('return'),
              (n[Symbol.asyncIterator] = function () {
                return this;
              }),
              n);
          function r(t) {
            n[t] =
              e[t] &&
              function (n) {
                return new Promise(function (r, a) {
                  ((n = e[t](n)), i(r, a, n.done, n.value));
                });
              };
          }
          function i(e, t, n, r) {
            Promise.resolve(r).then(function (t) {
              e({
                value: t,
                done: n,
              });
            }, t);
          }
        }),
        (R = function (e, t) {
          return (
            Object.defineProperty ? Object.defineProperty(e, 'raw', { value: t }) : (e.raw = t),
            e
          );
        }));
      var Le = Object.create
          ? function (e, t) {
              Object.defineProperty(e, 'default', {
                enumerable: !0,
                value: t,
              });
            }
          : function (e, t) {
              e.default = t;
            },
        Je = function (e) {
          return (
            (Je =
              Object.getOwnPropertyNames ||
              function (e) {
                var t = [];
                for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[t.length] = n);
                return t;
              }),
            Je(e)
          );
        };
      ((z = function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null)
          for (var n = Je(e), r = 0; r < n.length; r++) n[r] !== 'default' && G(t, e, n[r]);
        return (Le(t, e), t);
      }),
        (oe = function (e) {
          return e && e.__esModule ? e : { default: e };
        }),
        (U = function (e, t, n, r) {
          if (n === 'a' && !r) throw TypeError('Private accessor was defined without a getter');
          if (typeof t == 'function' ? e !== t || !r : !t.has(e))
            throw TypeError(
              'Cannot read private member from an object whose class did not declare it',
            );
          return n === 'm' ? r : n === 'a' ? r.call(e) : r ? r.value : t.get(e);
        }),
        (ue = function (e, t, n, r, i) {
          if (r === 'm') throw TypeError('Private method is not writable');
          if (r === 'a' && !i) throw TypeError('Private accessor was defined without a setter');
          if (typeof t == 'function' ? e !== t || !i : !t.has(e))
            throw TypeError(
              'Cannot write private member to an object whose class did not declare it',
            );
          return (r === 'a' ? i.call(e, n) : i ? (i.value = n) : t.set(e, n), n);
        }),
        (fe = function (e, t) {
          if (t === null || (typeof t != 'object' && typeof t != 'function'))
            throw TypeError("Cannot use 'in' operator on non-object");
          return typeof e == 'function' ? t === e : e.has(t);
        }),
        (J = function (e, t, n) {
          if (t != null) {
            if (typeof t != 'object' && typeof t != 'function') throw TypeError('Object expected.');
            var r, i;
            if (n) {
              if (!Symbol.asyncDispose) throw TypeError('Symbol.asyncDispose is not defined.');
              r = t[Symbol.asyncDispose];
            }
            if (r === void 0) {
              if (!Symbol.dispose) throw TypeError('Symbol.dispose is not defined.');
              ((r = t[Symbol.dispose]), n && (i = r));
            }
            if (typeof r != 'function') throw TypeError('Object not disposable.');
            (i &&
              (r = function () {
                try {
                  i.call(this);
                } catch (e) {
                  return Promise.reject(e);
                }
              }),
              e.stack.push({
                value: t,
                dispose: r,
                async: n,
              }));
          } else n && e.stack.push({ async: !0 });
          return t;
        }));
      var ft =
        typeof SuppressedError == 'function'
          ? SuppressedError
          : function (e, t, n) {
              var r = Error(n);
              return ((r.name = 'SuppressedError'), (r.error = e), (r.suppressed = t), r);
            };
      ((Z = function (e) {
        function t(t) {
          ((e.error = e.hasError
            ? new ft(t, e.error, 'An error was suppressed during disposal.')
            : t),
            (e.hasError = !0));
        }
        var n,
          r = 0;
        function i() {
          for (; (n = e.stack.pop());)
            try {
              if (!n.async && r === 1) return ((r = 0), e.stack.push(n), Promise.resolve().then(i));
              if (n.dispose) {
                var a = n.dispose.call(n.value);
                if (n.async)
                  return (
                    (r |= 2),
                    Promise.resolve(a).then(i, function (e) {
                      return (t(e), i());
                    })
                  );
              } else r |= 1;
            } catch (e) {
              t(e);
            }
          if (r === 1) return e.hasError ? Promise.reject(e.error) : Promise.resolve();
          if (e.hasError) throw e.error;
        }
        return i();
      }),
        (Oe = function (e, t) {
          return typeof e == 'string' && /^\.\.?\//.test(e)
            ? e.replace(
                /\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i,
                function (e, n, r, i, a) {
                  return n
                    ? t
                      ? '.jsx'
                      : '.js'
                    : r && (!i || !a)
                      ? e
                      : r + i + '.' + a.toLowerCase() + 'js';
                },
              )
            : e;
        }),
        e('__extends', n),
        e('__assign', r),
        e('__rest', i),
        e('__decorate', a),
        e('__param', o),
        e('__esDecorate', s),
        e('__runInitializers', c),
        e('__propKey', l),
        e('__setFunctionName', u),
        e('__metadata', d),
        e('__awaiter', f),
        e('__generator', p),
        e('__exportStar', h),
        e('__createBinding', G),
        e('__values', g),
        e('__read', v),
        e('__spread', C),
        e('__spreadArrays', D),
        e('__spreadArray', O),
        e('__await', k),
        e('__asyncGenerator', A),
        e('__asyncDelegator', P),
        e('__asyncValues', L),
        e('__makeTemplateObject', R),
        e('__importStar', z),
        e('__importDefault', oe),
        e('__classPrivateFieldGet', U),
        e('__classPrivateFieldSet', ue),
        e('__classPrivateFieldIn', fe),
        e('__addDisposableResource', J),
        e('__disposeResources', Z),
        e('__rewriteRelativeImportExtension', Oe));
    }),
      0 &&
        (t.exports = {
          __extends: n,
          __assign: r,
          __rest: i,
          __decorate: a,
          __param: o,
          __esDecorate: s,
          __runInitializers: c,
          __propKey: l,
          __setFunctionName: u,
          __metadata: d,
          __awaiter: f,
          __generator: p,
          __exportStar: h,
          __createBinding: G,
          __values: g,
          __read: v,
          __spread: C,
          __spreadArrays: D,
          __spreadArray: O,
          __await: k,
          __asyncGenerator: A,
          __asyncDelegator: P,
          __asyncValues: L,
          __makeTemplateObject: R,
          __importStar: z,
          __importDefault: oe,
          __classPrivateFieldGet: U,
          __classPrivateFieldSet: ue,
          __classPrivateFieldIn: fe,
          __addDisposableResource: J,
          __disposeResources: Z,
          __rewriteRelativeImportExtension: Oe,
        }));
  }),
  import_tslib = /* @__PURE__ */ __toESM(require_tslib()),
  {
    __extends,
    __assign,
    __rest,
    __decorate,
    __param,
    __esDecorate,
    __runInitializers,
    __propKey,
    __setFunctionName,
    __metadata,
    __awaiter,
    __generator,
    __exportStar,
    __createBinding,
    __values,
    __read,
    __spread,
    __spreadArrays,
    __spreadArray,
    __await,
    __asyncGenerator,
    __asyncDelegator,
    __asyncValues,
    __makeTemplateObject,
    __importStar,
    __importDefault,
    __classPrivateFieldGet,
    __classPrivateFieldSet,
    __classPrivateFieldIn,
    __addDisposableResource,
    __disposeResources,
    __rewriteRelativeImportExtension,
  } = import_tslib.default,
  resolveFetch$3 = (e) => (e ? (...t) => e(...t) : (...e) => fetch(...e)),
  FunctionsError = class extends Error {
    constructor(e, t = 'FunctionsError', n) {
      (super(e), (this.name = t), (this.context = n));
    }
    toJSON() {
      return {
        name: this.name,
        message: this.message,
        context: this.context,
      };
    }
  },
  FunctionsFetchError = class extends FunctionsError {
    constructor(e) {
      super('Failed to send a request to the Edge Function', 'FunctionsFetchError', e);
    }
  },
  FunctionsRelayError = class extends FunctionsError {
    constructor(e) {
      super('Relay Error invoking the Edge Function', 'FunctionsRelayError', e);
    }
  },
  FunctionsHttpError = class extends FunctionsError {
    constructor(e) {
      super('Edge Function returned a non-2xx status code', 'FunctionsHttpError', e);
    }
  },
  FunctionRegion;
(function (e) {
  ((e.Any = 'any'),
    (e.ApNortheast1 = 'ap-northeast-1'),
    (e.ApNortheast2 = 'ap-northeast-2'),
    (e.ApSouth1 = 'ap-south-1'),
    (e.ApSoutheast1 = 'ap-southeast-1'),
    (e.ApSoutheast2 = 'ap-southeast-2'),
    (e.CaCentral1 = 'ca-central-1'),
    (e.EuCentral1 = 'eu-central-1'),
    (e.EuWest1 = 'eu-west-1'),
    (e.EuWest2 = 'eu-west-2'),
    (e.EuWest3 = 'eu-west-3'),
    (e.SaEast1 = 'sa-east-1'),
    (e.UsEast1 = 'us-east-1'),
    (e.UsWest1 = 'us-west-1'),
    (e.UsWest2 = 'us-west-2'));
})((FunctionRegion ||= {}));
//#endregion
//#region node_modules/@supabase/functions-js/dist/module/FunctionsClient.js
var FunctionsClient = class {
    constructor(e, { headers: t = {}, customFetch: n, region: r = FunctionRegion.Any } = {}) {
      ((this.url = e), (this.headers = t), (this.region = r), (this.fetch = resolveFetch$3(n)));
    }
    setAuth(e) {
      this.headers.Authorization = `Bearer ${e}`;
    }
    invoke(e) {
      return __awaiter(this, arguments, void 0, function* (e, t = {}) {
        var n, r;
        let i, a, o;
        try {
          let { headers: n, method: r, body: s, signal: c, timeout: l } = t,
            u = {},
            { region: d } = t;
          d ||= this.region;
          let f = new URL(`${this.url}/${e}`);
          d && d !== 'any' && ((u['x-region'] = d), f.searchParams.set('forceFunctionRegion', d));
          let p,
            h = !!n && Object.keys(n).some((e) => e.toLowerCase() === 'content-type');
          s && !h
            ? (typeof Blob < 'u' && s instanceof Blob) || s instanceof ArrayBuffer
              ? ((u['Content-Type'] = 'application/octet-stream'), (p = s))
              : typeof s == 'string'
                ? ((u['Content-Type'] = 'text/plain'), (p = s))
                : typeof FormData < 'u' && s instanceof FormData
                  ? (p = s)
                  : ((u['Content-Type'] = 'application/json'), (p = JSON.stringify(s)))
            : (p =
                s &&
                typeof s != 'string' &&
                !(typeof Blob < 'u' && s instanceof Blob) &&
                !(s instanceof ArrayBuffer) &&
                !(typeof FormData < 'u' && s instanceof FormData)
                  ? JSON.stringify(s)
                  : s);
          let g = c;
          l &&
            ((a = new AbortController()),
            (i = setTimeout(() => a.abort(), l)),
            c
              ? ((g = a.signal), (o = () => a.abort()), c.addEventListener('abort', o))
              : (g = a.signal));
          let v = yield this.fetch(f.toString(), {
              method: r || 'POST',
              headers: Object.assign(Object.assign(Object.assign({}, u), this.headers), n),
              body: p,
              signal: g,
            }).catch((e) => {
              throw new FunctionsFetchError(e);
            }),
            C = v.headers.get('x-relay-error');
          if (C && C === 'true') throw new FunctionsRelayError(v);
          if (!v.ok) throw new FunctionsHttpError(v);
          let D = (v.headers.get('Content-Type') ?? 'text/plain')
              .split(';')[0]
              .trim()
              .toLowerCase(),
            O;
          return (
            (O =
              D === 'application/json'
                ? yield v.json()
                : D === 'application/octet-stream' || D === 'application/pdf'
                  ? yield v.blob()
                  : D === 'text/event-stream'
                    ? v
                    : D === 'multipart/form-data'
                      ? yield v.formData()
                      : yield v.text()),
            {
              data: O,
              error: null,
              response: v,
            }
          );
        } catch (e) {
          return {
            data: null,
            error: e,
            response:
              e instanceof FunctionsHttpError || e instanceof FunctionsRelayError
                ? e.context
                : void 0,
          };
        } finally {
          (i && clearTimeout(i),
            o && ((r = t.signal) == null || r.removeEventListener('abort', o)));
        }
      });
    }
  },
  DEFAULT_MAX_RETRIES = 3,
  getRetryDelay = (e) => Math.min(1e3 * 2 ** e, 3e4),
  RETRYABLE_STATUS_CODES = [520, 503],
  RETRYABLE_METHODS = ['GET', 'HEAD', 'OPTIONS'],
  PostgrestError = class extends Error {
    constructor(e) {
      (super(e.message),
        (this.name = 'PostgrestError'),
        (this.details = e.details),
        (this.hint = e.hint),
        (this.code = e.code));
    }
    toJSON() {
      return {
        name: this.name,
        message: this.message,
        details: this.details,
        hint: this.hint,
        code: this.code,
      };
    }
  };
function _typeof$2(e) {
  '@babel/helpers - typeof';
  return (
    (_typeof$2 =
      typeof Symbol == 'function' && typeof Symbol.iterator == 'symbol'
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == 'function' &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? 'symbol'
              : typeof e;
          }),
    _typeof$2(e)
  );
}
function toPrimitive$2(e, t) {
  if (_typeof$2(e) != 'object' || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || 'default');
    if (_typeof$2(r) != 'object') return r;
    throw TypeError('@@toPrimitive must return a primitive value.');
  }
  return (t === 'string' ? String : Number)(e);
}
function toPropertyKey$2(e) {
  var t = toPrimitive$2(e, 'string');
  return _typeof$2(t) == 'symbol' ? t : t + '';
}
function _defineProperty$2(e, t, n) {
  return (
    (t = toPropertyKey$2(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function ownKeys$2(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function _objectSpread2$2(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ownKeys$2(Object(n), !0).forEach(function (t) {
          _defineProperty$2(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ownKeys$2(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function sleep$1(e, t) {
  return new Promise((n) => {
    if (t?.aborted) {
      n();
      return;
    }
    let r = setTimeout(() => {
      (t?.removeEventListener('abort', i), n());
    }, e);
    function i() {
      (clearTimeout(r), n());
    }
    t?.addEventListener('abort', i);
  });
}
function shouldRetry(e, t, n, r) {
  return !(
    !r ||
    n >= DEFAULT_MAX_RETRIES ||
    !RETRYABLE_METHODS.includes(e) ||
    !RETRYABLE_STATUS_CODES.includes(t)
  );
}
var PostgrestBuilder = class {
    constructor(e) {
      var t, n, r, i, a;
      ((this.shouldThrowOnError = !1),
        (this.retryEnabled = !0),
        (this.method = e.method),
        (this.url = e.url),
        (this.headers = new Headers(e.headers)),
        (this.schema = e.schema),
        (this.body = e.body),
        (this.shouldThrowOnError = e.shouldThrowOnError ?? !1),
        (this.signal = e.signal),
        (this.isMaybeSingle = e.isMaybeSingle ?? !1),
        (this.shouldStripNulls = e.shouldStripNulls ?? !1),
        (this.urlLengthLimit = e.urlLengthLimit ?? 8e3),
        (this.retryEnabled = e.retry ?? !0),
        (this.fetch = e.fetch ? e.fetch : fetch));
    }
    throwOnError() {
      return ((this.shouldThrowOnError = !0), this);
    }
    stripNulls() {
      if (this.headers.get('Accept') === 'text/csv')
        throw Error('stripNulls() cannot be used with csv()');
      return ((this.shouldStripNulls = !0), this);
    }
    setHeader(e, t) {
      return ((this.headers = new Headers(this.headers)), this.headers.set(e, t), this);
    }
    retry(e) {
      return ((this.retryEnabled = e), this);
    }
    then(e, t) {
      var n = this;
      if (
        (this.schema === void 0 ||
          (['GET', 'HEAD'].includes(this.method)
            ? this.headers.set('Accept-Profile', this.schema)
            : this.headers.set('Content-Profile', this.schema)),
        this.method !== 'GET' &&
          this.method !== 'HEAD' &&
          this.headers.set('Content-Type', 'application/json'),
        this.shouldStripNulls)
      ) {
        let e = this.headers.get('Accept');
        e === 'application/vnd.pgrst.object+json'
          ? this.headers.set('Accept', 'application/vnd.pgrst.object+json;nulls=stripped')
          : (!e || e === 'application/json') &&
            this.headers.set('Accept', 'application/vnd.pgrst.array+json;nulls=stripped');
      }
      let r = this.fetch,
        i = (async () => {
          let e = 0;
          for (;;) {
            let a = {};
            (n.headers.forEach((e, t) => {
              a[t] = e;
            }),
              e > 0 && (a['X-Retry-Count'] = String(e)));
            let o;
            try {
              o = await r(n.url.toString(), {
                method: n.method,
                headers: a,
                body: JSON.stringify(n.body, (e, t) => (typeof t == 'bigint' ? t.toString() : t)),
                signal: n.signal,
              });
            } catch (t) {
              if (
                t?.name === 'AbortError' ||
                t?.code === 'ABORT_ERR' ||
                !RETRYABLE_METHODS.includes(n.method)
              )
                throw t;
              if (n.retryEnabled && e < DEFAULT_MAX_RETRIES) {
                let t = getRetryDelay(e);
                (e++, await sleep$1(t, n.signal));
                continue;
              }
              throw t;
            }
            if (shouldRetry(n.method, o.status, e, n.retryEnabled)) {
              var t, i;
              let r = o.headers?.get('Retry-After') ?? null,
                a = r === null ? getRetryDelay(e) : Math.max(0, parseInt(r, 10) || 0) * 1e3;
              (await o.text(), e++, await sleep$1(a, n.signal));
              continue;
            }
            return await n.processResponse(o);
          }
        })();
      return (
        this.shouldThrowOnError ||
          (i = i.catch((e) => {
            var t;
            let n = '',
              r = '',
              i = '',
              a = e?.cause;
            if (a) {
              var o, s, c, l;
              let t = a?.message ?? '',
                r = a?.code ?? '';
              ((n = `${e?.name ?? 'FetchError'}: ${e?.message}`),
                (n += `\n\nCaused by: ${a?.name ?? 'Error'}: ${t}`),
                r && (n += ` (${r})`),
                a?.stack && (n += `\n${a.stack}`));
            } else {
              var u;
              n = e?.stack ?? '';
            }
            let d = this.url.toString().length;
            return (
              e?.name === 'AbortError' || e?.code === 'ABORT_ERR'
                ? ((i = ''),
                  (r = 'Request was aborted (timeout or manual cancellation)'),
                  d > this.urlLengthLimit &&
                    (r += `. Note: Your request URL is ${d} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`))
                : (a?.name === 'HeadersOverflowError' || a?.code === 'UND_ERR_HEADERS_OVERFLOW') &&
                  ((i = ''),
                  (r = 'HTTP headers exceeded server limits (typically 16KB)'),
                  d > this.urlLengthLimit &&
                    (r += `. Your request URL is ${d} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),
              {
                success: !1,
                error: {
                  message: `${e?.name ?? 'FetchError'}: ${e?.message}`,
                  details: n,
                  hint: r,
                  code: i,
                },
                data: null,
                count: null,
                status: 0,
                statusText: '',
              }
            );
          })),
        i.then(e, t)
      );
    }
    async processResponse(e) {
      var t = this;
      let n = null,
        r = null,
        i = null,
        a = e.status,
        o = e.statusText;
      if (e.ok) {
        var s, c;
        if (t.method !== 'HEAD') {
          var l;
          let i = await e.text();
          if (i !== '') {
            if (t.headers.get('Accept') === 'text/csv') r = i;
            else if (
              t.headers.get('Accept') &&
              t.headers.get('Accept')?.includes('application/vnd.pgrst.plan+text')
            )
              r = i;
            else
              try {
                r = JSON.parse(i);
              } catch {
                if (((n = { message: i }), (r = null), t.shouldThrowOnError))
                  throw new PostgrestError({
                    message: i,
                    details: '',
                    hint: '',
                    code: '',
                  });
              }
          }
        }
        let d = t.headers.get('Prefer')?.match(/count=(exact|planned|estimated)/),
          f = e.headers.get('content-range')?.split('/');
        if ((d && f && f.length > 1 && (i = parseInt(f[1])), t.isMaybeSingle && Array.isArray(r))) {
          if (r.length > 1) {
            if (
              ((n = {
                code: 'PGRST116',
                details: `Results contain ${r.length} rows, application/vnd.pgrst.object+json requires 1 row`,
                hint: null,
                message: 'JSON object requested, multiple (or no) rows returned',
              }),
              (r = null),
              (i = null),
              (a = 406),
              (o = 'Not Acceptable'),
              t.shouldThrowOnError)
            ) {
              var u;
              throw new PostgrestError(
                _objectSpread2$2(_objectSpread2$2({}, n), {}, { hint: n.hint ?? '' }),
              );
            }
          } else r = r.length === 1 ? r[0] : null;
        }
      } else {
        let i = await e.text();
        try {
          ((n = JSON.parse(i)),
            Array.isArray(n) && e.status === 404 && ((r = []), (n = null), (a = 200), (o = 'OK')));
        } catch {
          e.status === 404 && i === '' ? ((a = 204), (o = 'No Content')) : (n = { message: i });
        }
        if (n && t.shouldThrowOnError) throw new PostgrestError(n);
      }
      return {
        success: n === null,
        error: n,
        data: r,
        count: i,
        status: a,
        statusText: o,
      };
    }
    returns() {
      /* istanbul ignore next */
      return this;
    }
    overrideTypes() {
      return this;
    }
  },
  PostgrestTransformBuilder = class extends PostgrestBuilder {
    throwOnError() {
      return super.throwOnError();
    }
    select(e) {
      let t = !1,
        n = (e ?? '*')
          .split('')
          .map((e) => (/\s/.test(e) && !t ? '' : (e === '"' && (t = !t), e)))
          .join('');
      return (
        this.url.searchParams.set('select', n),
        this.headers.append('Prefer', 'return=representation'),
        this
      );
    }
    order(e, { ascending: t = !0, nullsFirst: n, foreignTable: r, referencedTable: i = r } = {}) {
      let a = i ? `${i}.order` : 'order',
        o = this.url.searchParams.get(a);
      return (
        this.url.searchParams.set(
          a,
          `${o ? `${o},` : ''}${e}.${t ? 'asc' : 'desc'}${n === void 0 ? '' : n ? '.nullsfirst' : '.nullslast'}`,
        ),
        this
      );
    }
    limit(e, { foreignTable: t, referencedTable: n = t } = {}) {
      let r = n === void 0 ? 'limit' : `${n}.limit`;
      return (this.url.searchParams.set(r, `${e}`), this);
    }
    range(e, t, { foreignTable: n, referencedTable: r = n } = {}) {
      let i = r === void 0 ? 'offset' : `${r}.offset`,
        a = r === void 0 ? 'limit' : `${r}.limit`;
      return (
        this.url.searchParams.set(i, `${e}`),
        this.url.searchParams.set(a, `${t - e + 1}`),
        this
      );
    }
    abortSignal(e) {
      return ((this.signal = e), this);
    }
    single() {
      return (this.headers.set('Accept', 'application/vnd.pgrst.object+json'), this);
    }
    maybeSingle() {
      return ((this.isMaybeSingle = !0), this);
    }
    csv() {
      return (this.headers.set('Accept', 'text/csv'), this);
    }
    geojson() {
      return (this.headers.set('Accept', 'application/geo+json'), this);
    }
    explain({
      analyze: e = !1,
      verbose: t = !1,
      settings: n = !1,
      buffers: r = !1,
      wal: i = !1,
      format: a = 'text',
    } = {}) {
      var o;
      let s = [
          e ? 'analyze' : null,
          t ? 'verbose' : null,
          n ? 'settings' : null,
          r ? 'buffers' : null,
          i ? 'wal' : null,
        ]
          .filter(Boolean)
          .join('|'),
        c = this.headers.get('Accept') ?? 'application/json';
      return (
        this.headers.set('Accept', `application/vnd.pgrst.plan+${a}; for="${c}"; options=${s};`),
        this
      );
    }
    rollback() {
      return (this.headers.append('Prefer', 'tx=rollback'), this);
    }
    returns() {
      return this;
    }
    maxAffected(e) {
      return (
        this.headers.append('Prefer', 'handling=strict'),
        this.headers.append('Prefer', `max-affected=${e}`),
        this
      );
    }
  },
  PostgrestReservedCharsRegexp$1 = /* @__PURE__ */ RegExp('[,()]'),
  PostgrestFilterBuilder = class extends PostgrestTransformBuilder {
    throwOnError() {
      return super.throwOnError();
    }
    eq(e, t) {
      return (this.url.searchParams.append(e, `eq.${t}`), this);
    }
    neq(e, t) {
      return (this.url.searchParams.append(e, `neq.${t}`), this);
    }
    gt(e, t) {
      return (this.url.searchParams.append(e, `gt.${t}`), this);
    }
    gte(e, t) {
      return (this.url.searchParams.append(e, `gte.${t}`), this);
    }
    lt(e, t) {
      return (this.url.searchParams.append(e, `lt.${t}`), this);
    }
    lte(e, t) {
      return (this.url.searchParams.append(e, `lte.${t}`), this);
    }
    like(e, t) {
      return (this.url.searchParams.append(e, `like.${t}`), this);
    }
    likeAllOf(e, t) {
      return (this.url.searchParams.append(e, `like(all).{${t.join(',')}}`), this);
    }
    likeAnyOf(e, t) {
      return (this.url.searchParams.append(e, `like(any).{${t.join(',')}}`), this);
    }
    ilike(e, t) {
      return (this.url.searchParams.append(e, `ilike.${t}`), this);
    }
    ilikeAllOf(e, t) {
      return (this.url.searchParams.append(e, `ilike(all).{${t.join(',')}}`), this);
    }
    ilikeAnyOf(e, t) {
      return (this.url.searchParams.append(e, `ilike(any).{${t.join(',')}}`), this);
    }
    regexMatch(e, t) {
      return (this.url.searchParams.append(e, `match.${t}`), this);
    }
    regexIMatch(e, t) {
      return (this.url.searchParams.append(e, `imatch.${t}`), this);
    }
    is(e, t) {
      return (this.url.searchParams.append(e, `is.${t}`), this);
    }
    isDistinct(e, t) {
      return (this.url.searchParams.append(e, `isdistinct.${t}`), this);
    }
    in(e, t) {
      let n = Array.from(new Set(t))
        .map((e) =>
          typeof e == 'string' && PostgrestReservedCharsRegexp$1.test(e) ? `"${e}"` : `${e}`,
        )
        .join(',');
      return (this.url.searchParams.append(e, `in.(${n})`), this);
    }
    notIn(e, t) {
      let n = Array.from(new Set(t))
        .map((e) =>
          typeof e == 'string' && PostgrestReservedCharsRegexp$1.test(e) ? `"${e}"` : `${e}`,
        )
        .join(',');
      return (this.url.searchParams.append(e, `not.in.(${n})`), this);
    }
    contains(e, t) {
      return (
        typeof t == 'string'
          ? this.url.searchParams.append(e, `cs.${t}`)
          : Array.isArray(t)
            ? this.url.searchParams.append(e, `cs.{${t.join(',')}}`)
            : this.url.searchParams.append(e, `cs.${JSON.stringify(t)}`),
        this
      );
    }
    containedBy(e, t) {
      return (
        typeof t == 'string'
          ? this.url.searchParams.append(e, `cd.${t}`)
          : Array.isArray(t)
            ? this.url.searchParams.append(e, `cd.{${t.join(',')}}`)
            : this.url.searchParams.append(e, `cd.${JSON.stringify(t)}`),
        this
      );
    }
    rangeGt(e, t) {
      return (this.url.searchParams.append(e, `sr.${t}`), this);
    }
    rangeGte(e, t) {
      return (this.url.searchParams.append(e, `nxl.${t}`), this);
    }
    rangeLt(e, t) {
      return (this.url.searchParams.append(e, `sl.${t}`), this);
    }
    rangeLte(e, t) {
      return (this.url.searchParams.append(e, `nxr.${t}`), this);
    }
    rangeAdjacent(e, t) {
      return (this.url.searchParams.append(e, `adj.${t}`), this);
    }
    overlaps(e, t) {
      return (
        typeof t == 'string'
          ? this.url.searchParams.append(e, `ov.${t}`)
          : this.url.searchParams.append(e, `ov.{${t.join(',')}}`),
        this
      );
    }
    textSearch(e, t, { config: n, type: r } = {}) {
      let i = '';
      r === 'plain' ? (i = 'pl') : r === 'phrase' ? (i = 'ph') : r === 'websearch' && (i = 'w');
      let a = n === void 0 ? '' : `(${n})`;
      return (this.url.searchParams.append(e, `${i}fts${a}.${t}`), this);
    }
    match(e) {
      return (
        Object.entries(e)
          .filter(([e, t]) => t !== void 0)
          .forEach(([e, t]) => {
            this.url.searchParams.append(e, `eq.${t}`);
          }),
        this
      );
    }
    not(e, t, n) {
      return (this.url.searchParams.append(e, `not.${t}.${n}`), this);
    }
    or(e, { foreignTable: t, referencedTable: n = t } = {}) {
      let r = n ? `${n}.or` : 'or';
      return (this.url.searchParams.append(r, `(${e})`), this);
    }
    filter(e, t, n) {
      return (this.url.searchParams.append(e, `${t}.${n}`), this);
    }
  },
  PostgrestQueryBuilder = class {
    constructor(e, { headers: t = {}, schema: n, fetch: r, urlLengthLimit: i = 8e3, retry: a }) {
      ((this.url = e),
        (this.headers = new Headers(t)),
        (this.schema = n),
        (this.fetch = r),
        (this.urlLengthLimit = i),
        (this.retry = a));
    }
    cloneRequestState() {
      return {
        url: new URL(this.url.toString()),
        headers: new Headers(this.headers),
      };
    }
    select(e, t) {
      let { head: n = !1, count: r } = t ?? {},
        i = n ? 'HEAD' : 'GET',
        a = !1,
        o = (e ?? '*')
          .split('')
          .map((e) => (/\s/.test(e) && !a ? '' : (e === '"' && (a = !a), e)))
          .join(''),
        { url: s, headers: c } = this.cloneRequestState();
      return (
        s.searchParams.set('select', o),
        r && c.append('Prefer', `count=${r}`),
        new PostgrestFilterBuilder({
          method: i,
          url: s,
          headers: c,
          schema: this.schema,
          fetch: this.fetch,
          urlLengthLimit: this.urlLengthLimit,
          retry: this.retry,
        })
      );
    }
    insert(e, { count: t, defaultToNull: n = !0 } = {}) {
      var r;
      let i = 'POST',
        { url: a, headers: o } = this.cloneRequestState();
      if (
        (t && o.append('Prefer', `count=${t}`),
        n || o.append('Prefer', 'missing=default'),
        Array.isArray(e))
      ) {
        let t = e.reduce((e, t) => e.concat(Object.keys(t)), []);
        if (t.length > 0) {
          let e = [...new Set(t)].map((e) => `"${e}"`);
          a.searchParams.set('columns', e.join(','));
        }
      }
      return new PostgrestFilterBuilder({
        method: 'POST',
        url: a,
        headers: o,
        schema: this.schema,
        body: e,
        fetch: this.fetch ?? fetch,
        urlLengthLimit: this.urlLengthLimit,
        retry: this.retry,
      });
    }
    upsert(e, { onConflict: t, ignoreDuplicates: n = !1, count: r, defaultToNull: i = !0 } = {}) {
      var a;
      let o = 'POST',
        { url: s, headers: c } = this.cloneRequestState();
      if (
        (c.append('Prefer', `resolution=${n ? 'ignore' : 'merge'}-duplicates`),
        t !== void 0 && s.searchParams.set('on_conflict', t),
        r && c.append('Prefer', `count=${r}`),
        i || c.append('Prefer', 'missing=default'),
        Array.isArray(e))
      ) {
        let t = e.reduce((e, t) => e.concat(Object.keys(t)), []);
        if (t.length > 0) {
          let e = [...new Set(t)].map((e) => `"${e}"`);
          s.searchParams.set('columns', e.join(','));
        }
      }
      return new PostgrestFilterBuilder({
        method: 'POST',
        url: s,
        headers: c,
        schema: this.schema,
        body: e,
        fetch: this.fetch ?? fetch,
        urlLengthLimit: this.urlLengthLimit,
        retry: this.retry,
      });
    }
    update(e, { count: t } = {}) {
      var n;
      let r = 'PATCH',
        { url: i, headers: a } = this.cloneRequestState();
      return (
        t && a.append('Prefer', `count=${t}`),
        new PostgrestFilterBuilder({
          method: 'PATCH',
          url: i,
          headers: a,
          schema: this.schema,
          body: e,
          fetch: this.fetch ?? fetch,
          urlLengthLimit: this.urlLengthLimit,
          retry: this.retry,
        })
      );
    }
    delete({ count: e } = {}) {
      var t;
      let n = 'DELETE',
        { url: r, headers: i } = this.cloneRequestState();
      return (
        e && i.append('Prefer', `count=${e}`),
        new PostgrestFilterBuilder({
          method: 'DELETE',
          url: r,
          headers: i,
          schema: this.schema,
          fetch: this.fetch ?? fetch,
          urlLengthLimit: this.urlLengthLimit,
          retry: this.retry,
        })
      );
    }
  },
  PostgrestClient = class e {
    constructor(
      e,
      { headers: t = {}, schema: n, fetch: r, timeout: i, urlLengthLimit: a = 8e3, retry: o } = {},
    ) {
      ((this.url = e),
        (this.headers = new Headers(t)),
        (this.schemaName = n),
        (this.urlLengthLimit = a));
      let s = r ?? globalThis.fetch;
      ((this.fetch =
        i !== void 0 && i > 0
          ? (e, t) => {
              let n = new AbortController(),
                r = setTimeout(() => n.abort(), i),
                a = t?.signal;
              if (a) {
                if (a.aborted) return (clearTimeout(r), s(e, t));
                let i = () => {
                  (clearTimeout(r), n.abort());
                };
                return (
                  a.addEventListener('abort', i, { once: !0 }),
                  s(e, _objectSpread2$2(_objectSpread2$2({}, t), {}, { signal: n.signal })).finally(
                    () => {
                      (clearTimeout(r), a.removeEventListener('abort', i));
                    },
                  )
                );
              }
              return s(
                e,
                _objectSpread2$2(_objectSpread2$2({}, t), {}, { signal: n.signal }),
              ).finally(() => clearTimeout(r));
            }
          : s),
        (this.retry = o));
    }
    from(e) {
      if (!e || typeof e != 'string' || e.trim() === '')
        throw Error('Invalid relation name: relation must be a non-empty string.');
      return new PostgrestQueryBuilder(new URL(`${this.url}/${e}`), {
        headers: new Headers(this.headers),
        schema: this.schemaName,
        fetch: this.fetch,
        urlLengthLimit: this.urlLengthLimit,
        retry: this.retry,
      });
    }
    schema(t) {
      return new e(this.url, {
        headers: this.headers,
        schema: t,
        fetch: this.fetch,
        urlLengthLimit: this.urlLengthLimit,
        retry: this.retry,
      });
    }
    rpc(e, t = {}, { head: n = !1, get: r = !1, count: i } = {}) {
      var a;
      let o,
        s = new URL(`${this.url}/rpc/${e}`),
        c,
        l = (e) => typeof e == 'object' && !!e && (!Array.isArray(e) || e.some(l)),
        u = n && Object.values(t).some(l);
      u
        ? ((o = 'POST'), (c = t))
        : n || r
          ? ((o = n ? 'HEAD' : 'GET'),
            Object.entries(t)
              .filter(([e, t]) => t !== void 0)
              .map(([e, t]) => [e, Array.isArray(t) ? `{${t.join(',')}}` : `${t}`])
              .forEach(([e, t]) => {
                s.searchParams.append(e, t);
              }))
          : ((o = 'POST'), (c = t));
      let d = new Headers(this.headers);
      return (
        u
          ? d.set('Prefer', i ? `count=${i},return=minimal` : 'return=minimal')
          : i && d.set('Prefer', `count=${i}`),
        new PostgrestFilterBuilder({
          method: o,
          url: s,
          headers: d,
          schema: this.schemaName,
          body: c,
          fetch: this.fetch ?? fetch,
          urlLengthLimit: this.urlLengthLimit,
          retry: this.retry,
        })
      );
    }
  },
  WebSocketFactory = class {
    constructor() {}
    static detectEnvironment() {
      var e;
      if (typeof WebSocket < 'u')
        return {
          type: 'native',
          wsConstructor: WebSocket,
        };
      let t = globalThis;
      if (typeof globalThis < 'u' && t.WebSocket !== void 0)
        return {
          type: 'native',
          wsConstructor: t.WebSocket,
        };
      let n = typeof global < 'u' ? global : void 0;
      if (n && n.WebSocket !== void 0)
        return {
          type: 'native',
          wsConstructor: n.WebSocket,
        };
      if (typeof globalThis < 'u' && t.WebSocketPair !== void 0 && globalThis.WebSocket === void 0)
        return {
          type: 'cloudflare',
          error:
            'Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.',
          workaround:
            'Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime.',
        };
      if (
        (typeof globalThis < 'u' && t.EdgeRuntime) ||
        (typeof navigator < 'u' && navigator.userAgent?.includes('Vercel-Edge'))
      )
        return {
          type: 'unsupported',
          error:
            'Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.',
          workaround:
            'Use serverless functions or a different deployment target for WebSocket functionality.',
        };
      let r = globalThis.process;
      if (r) {
        let e = r.versions;
        if (e && e.node)
          return {
            type: 'unsupported',
            error: 'Node.js detected but native WebSocket not found.',
            workaround:
              'Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option.',
          };
      }
      return {
        type: 'unsupported',
        error: 'Unknown JavaScript runtime without WebSocket support.',
        workaround:
          "Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation.",
      };
    }
    static getWebSocketConstructor() {
      let e = this.detectEnvironment();
      if (e.wsConstructor) return e.wsConstructor;
      let t = e.error || 'WebSocket not supported in this environment.';
      throw (e.workaround && (t += `\n\nSuggested solution: ${e.workaround}`), Error(t));
    }
    static isWebSocketSupported() {
      try {
        return this.detectEnvironment().type === 'native';
      } catch {
        return !1;
      }
    }
  },
  version$2 = '2.112.3',
  DEFAULT_VERSION = `realtime-js/${version$2}`,
  VSN_1_0_0 = '1.0.0',
  VSN_2_0_0 = '2.0.0',
  DEFAULT_VSN$1 = VSN_2_0_0,
  DEFAULT_TIMEOUT$1 = 1e4,
  CHANNEL_STATES$1 = {
    closed: 'closed',
    errored: 'errored',
    joined: 'joined',
    joining: 'joining',
    leaving: 'leaving',
  },
  CHANNEL_EVENTS$1 = {
    close: 'phx_close',
    error: 'phx_error',
    join: 'phx_join',
    reply: 'phx_reply',
    leave: 'phx_leave',
    access_token: 'access_token',
  },
  CONNECTION_STATE = {
    connecting: 'connecting',
    open: 'open',
    closing: 'closing',
    closed: 'closed',
  },
  Serializer = class {
    constructor(e) {
      ((this.HEADER_LENGTH = 1),
        (this.USER_BROADCAST_PUSH_META_LENGTH = 6),
        (this.KINDS = {
          userBroadcastPush: 3,
          userBroadcast: 4,
        }),
        (this.BINARY_ENCODING = 0),
        (this.JSON_ENCODING = 1),
        (this.BROADCAST_EVENT = 'broadcast'),
        (this.allowedMetadataKeys = []),
        (this.allowedMetadataKeys = e ?? []));
    }
    encode(e, t) {
      if (
        e.event === this.BROADCAST_EVENT &&
        !(e.payload instanceof ArrayBuffer) &&
        typeof e.payload.event == 'string'
      )
        return t(this._binaryEncodeUserBroadcastPush(e));
      let n = [e.join_ref, e.ref, e.topic, e.event, e.payload];
      return t(JSON.stringify(n));
    }
    _binaryEncodeUserBroadcastPush(e) {
      var t;
      return this._isArrayBuffer(e.payload?.payload)
        ? this._encodeBinaryUserBroadcastPush(e)
        : this._encodeJsonUserBroadcastPush(e);
    }
    _encodeBinaryUserBroadcastPush(e) {
      var t, n;
      let r = e.payload?.payload ?? /* @__PURE__ */ new ArrayBuffer(0);
      return this._encodeUserBroadcastPush(e, this.BINARY_ENCODING, r);
    }
    _encodeJsonUserBroadcastPush(e) {
      var t, n;
      let r = e.payload?.payload ?? {},
        i = new TextEncoder().encode(JSON.stringify(r)).buffer;
      return this._encodeUserBroadcastPush(e, this.JSON_ENCODING, i);
    }
    _encodeUserBroadcastPush(e, t, n) {
      var r, i;
      let a = new TextEncoder(),
        o = a.encode(e.topic),
        s = a.encode(e.ref ?? ''),
        c = a.encode(e.join_ref ?? ''),
        l = a.encode(e.payload.event),
        u = this.allowedMetadataKeys ? this._pick(e.payload, this.allowedMetadataKeys) : {},
        d = a.encode(Object.keys(u).length === 0 ? '' : JSON.stringify(u));
      if (c.length > 255) throw Error(`joinRef length ${c.length} exceeds maximum of 255`);
      if (s.length > 255) throw Error(`ref length ${s.length} exceeds maximum of 255`);
      if (o.length > 255) throw Error(`topic length ${o.length} exceeds maximum of 255`);
      if (l.length > 255) throw Error(`userEvent length ${l.length} exceeds maximum of 255`);
      if (d.length > 255) throw Error(`metadata length ${d.length} exceeds maximum of 255`);
      let f =
          this.USER_BROADCAST_PUSH_META_LENGTH +
          c.length +
          s.length +
          o.length +
          l.length +
          d.length,
        p = new ArrayBuffer(this.HEADER_LENGTH + f),
        h = new DataView(p),
        g = new Uint8Array(p),
        v = 0;
      (h.setUint8(v++, this.KINDS.userBroadcastPush),
        h.setUint8(v++, c.length),
        h.setUint8(v++, s.length),
        h.setUint8(v++, o.length),
        h.setUint8(v++, l.length),
        h.setUint8(v++, d.length),
        h.setUint8(v++, t),
        g.set(c, v),
        (v += c.length),
        g.set(s, v),
        (v += s.length),
        g.set(o, v),
        (v += o.length),
        g.set(l, v),
        (v += l.length),
        g.set(d, v),
        (v += d.length));
      var C = new Uint8Array(p.byteLength + n.byteLength);
      return (C.set(new Uint8Array(p), 0), C.set(new Uint8Array(n), p.byteLength), C.buffer);
    }
    decode(e, t) {
      if (this._isArrayBuffer(e)) return t(this._binaryDecode(e));
      if (typeof e == 'string') {
        let [n, r, i, a, o] = JSON.parse(e);
        return t({
          join_ref: n,
          ref: r,
          topic: i,
          event: a,
          payload: o,
        });
      }
      return t({});
    }
    _binaryDecode(e) {
      let t = new DataView(e),
        n = t.getUint8(0),
        r = new TextDecoder();
      switch (n) {
        case this.KINDS.userBroadcast:
          return this._decodeUserBroadcast(e, t, r);
      }
    }
    _decodeUserBroadcast(e, t, n) {
      let r = t.getUint8(1),
        i = t.getUint8(2),
        a = t.getUint8(3),
        o = t.getUint8(4),
        s = this.HEADER_LENGTH + 4,
        c = n.decode(e.slice(s, s + r));
      s += r;
      let l = n.decode(e.slice(s, s + i));
      s += i;
      let u = n.decode(e.slice(s, s + a));
      s += a;
      let d = e.slice(s, e.byteLength),
        f = o === this.JSON_ENCODING ? JSON.parse(n.decode(d)) : d,
        p = {
          type: this.BROADCAST_EVENT,
          event: l,
          payload: f,
        };
      return (
        a > 0 && (p.meta = JSON.parse(u)),
        {
          join_ref: null,
          ref: null,
          topic: c,
          event: this.BROADCAST_EVENT,
          payload: p,
        }
      );
    }
    _isArrayBuffer(e) {
      var t;
      return e instanceof ArrayBuffer || e?.constructor?.name === 'ArrayBuffer';
    }
    _pick(e, t) {
      return !e || typeof e != 'object'
        ? {}
        : Object.fromEntries(Object.entries(e).filter(([e]) => t.includes(e)));
    }
  },
  PostgresTypes;
(function (e) {
  ((e.abstime = 'abstime'),
    (e.bool = 'bool'),
    (e.date = 'date'),
    (e.daterange = 'daterange'),
    (e.float4 = 'float4'),
    (e.float8 = 'float8'),
    (e.int2 = 'int2'),
    (e.int4 = 'int4'),
    (e.int4range = 'int4range'),
    (e.int8 = 'int8'),
    (e.int8range = 'int8range'),
    (e.json = 'json'),
    (e.jsonb = 'jsonb'),
    (e.money = 'money'),
    (e.numeric = 'numeric'),
    (e.oid = 'oid'),
    (e.reltime = 'reltime'),
    (e.text = 'text'),
    (e.time = 'time'),
    (e.timestamp = 'timestamp'),
    (e.timestamptz = 'timestamptz'),
    (e.timetz = 'timetz'),
    (e.tsrange = 'tsrange'),
    (e.tstzrange = 'tstzrange'));
})((PostgresTypes ||= {}));
var convertChangeData = (e, t, n = {}) => {
    var r;
    let i = n.skipTypes ?? [];
    return t ? Object.keys(t).reduce((n, r) => ((n[r] = convertColumn(r, e, t, i)), n), {}) : {};
  },
  convertColumn = (e, t, n, r) => {
    let i = t.find((t) => t.name === e)?.type,
      a = n[e];
    return i && !r.includes(i) ? convertCell(i, a) : noop(a);
  },
  convertCell = (e, t) => {
    if (e.charAt(0) === '_') return toArray(t, e.slice(1, e.length));
    switch (e) {
      case PostgresTypes.bool:
        return toBoolean(t);
      case PostgresTypes.float4:
      case PostgresTypes.float8:
      case PostgresTypes.int2:
      case PostgresTypes.int4:
      case PostgresTypes.int8:
      case PostgresTypes.numeric:
      case PostgresTypes.oid:
        return toNumber(t);
      case PostgresTypes.json:
      case PostgresTypes.jsonb:
        return toJson(t);
      case PostgresTypes.timestamp:
        return toTimestampString(t);
      case PostgresTypes.abstime:
      case PostgresTypes.date:
      case PostgresTypes.daterange:
      case PostgresTypes.int4range:
      case PostgresTypes.int8range:
      case PostgresTypes.money:
      case PostgresTypes.reltime:
      case PostgresTypes.text:
      case PostgresTypes.time:
      case PostgresTypes.timestamptz:
      case PostgresTypes.timetz:
      case PostgresTypes.tsrange:
      case PostgresTypes.tstzrange:
        return noop(t);
      default:
        return noop(t);
    }
  },
  noop = (e) => e,
  toBoolean = (e) => {
    switch (e) {
      case 't':
        return !0;
      case 'f':
        return !1;
      default:
        return e;
    }
  },
  toNumber = (e) => {
    if (typeof e == 'string') {
      let t = parseFloat(e);
      if (!Number.isNaN(t)) return t;
    }
    return e;
  },
  toJson = (e) => {
    if (typeof e == 'string')
      try {
        return JSON.parse(e);
      } catch {
        return e;
      }
    return e;
  },
  toArray = (e, t) => {
    if (typeof e != 'string') return e;
    let n = e.length - 1,
      r = e[n];
    if (e[0] === '{' && r === '}') {
      let r,
        i = e.slice(1, n);
      try {
        r = JSON.parse('[' + i + ']');
      } catch {
        r = i ? i.split(',') : [];
      }
      return r.map((e) => convertCell(t, e));
    }
    return e;
  },
  toTimestampString = (e) => (typeof e == 'string' ? e.replace(' ', 'T') : e),
  httpEndpointURL = (e) => {
    let t = new URL(e);
    return (
      (t.protocol = t.protocol.replace(/^ws/i, 'http')),
      (t.pathname = t.pathname
        .replace(/\/+$/, '')
        .replace(/\/socket\/websocket$/i, '')
        .replace(/\/socket$/i, '')
        .replace(/\/websocket$/i, '')),
      t.pathname === '' || t.pathname === '/'
        ? (t.pathname = '/api/broadcast')
        : (t.pathname += '/api/broadcast'),
      t.href
    );
  },
  closure = (e) =>
    typeof e == 'function'
      ? e
      : function () {
          return e;
        },
  globalSelf = typeof self < 'u' ? self : null,
  phxWindow = typeof window < 'u' ? window : null,
  global$1 = globalSelf || phxWindow || globalThis,
  DEFAULT_VSN = '2.0.0',
  DEFAULT_TIMEOUT = 1e4,
  WS_CLOSE_NORMAL = 1e3,
  MAX_LONGPOLL_BATCH_SIZE = 100,
  SOCKET_STATES = {
    connecting: 0,
    open: 1,
    closing: 2,
    closed: 3,
  },
  CHANNEL_STATES = {
    closed: 'closed',
    errored: 'errored',
    joined: 'joined',
    joining: 'joining',
    leaving: 'leaving',
  },
  CHANNEL_EVENTS = {
    close: 'phx_close',
    error: 'phx_error',
    join: 'phx_join',
    reply: 'phx_reply',
    leave: 'phx_leave',
  },
  TRANSPORTS = {
    longpoll: 'longpoll',
    websocket: 'websocket',
  },
  XHR_STATES = { complete: 4 },
  AUTH_TOKEN_PREFIX = 'base64url.bearer.phx.',
  Push = class {
    constructor(e, t, n, r) {
      ((this.channel = e),
        (this.event = t),
        (this.payload =
          n ||
          function () {
            return {};
          }),
        (this.receivedResp = null),
        (this.timeout = r),
        (this.timeoutTimer = null),
        (this.recHooks = []),
        (this.sent = !1),
        (this.ref = void 0));
    }
    resend(e) {
      ((this.timeout = e), this.reset(), this.send());
    }
    send() {
      this.hasReceived('timeout') ||
        (this.startTimeout(),
        (this.sent = !0),
        this.channel.socket.push({
          topic: this.channel.topic,
          event: this.event,
          payload: this.payload(),
          ref: this.ref,
          join_ref: this.channel.joinRef(),
        }));
    }
    receive(e, t) {
      return (
        this.hasReceived(e) && t(this.receivedResp.response),
        this.recHooks.push({
          status: e,
          callback: t,
        }),
        this
      );
    }
    reset() {
      (this.cancelRefEvent(),
        (this.ref = null),
        (this.refEvent = null),
        (this.receivedResp = null),
        (this.sent = !1));
    }
    destroy() {
      (this.cancelRefEvent(), this.cancelTimeout());
    }
    matchReceive({ status: e, response: t, _ref: n }) {
      this.recHooks.filter((t) => t.status === e).forEach((e) => e.callback(t));
    }
    cancelRefEvent() {
      this.refEvent && this.channel.off(this.refEvent);
    }
    cancelTimeout() {
      (clearTimeout(this.timeoutTimer), (this.timeoutTimer = null));
    }
    startTimeout() {
      (this.timeoutTimer && this.cancelTimeout(),
        (this.ref = this.channel.socket.makeRef()),
        (this.refEvent = this.channel.replyEventName(this.ref)),
        this.channel.on(this.refEvent, (e) => {
          (this.cancelRefEvent(),
            this.cancelTimeout(),
            (this.receivedResp = e),
            this.matchReceive(e));
        }),
        (this.timeoutTimer = setTimeout(() => {
          this.trigger('timeout', {});
        }, this.timeout)));
    }
    hasReceived(e) {
      return this.receivedResp && this.receivedResp.status === e;
    }
    trigger(e, t) {
      this.channel.trigger(this.refEvent, {
        status: e,
        response: t,
      });
    }
  },
  Timer = class {
    constructor(e, t) {
      ((this.callback = e), (this.timerCalc = t), (this.timer = void 0), (this.tries = 0));
    }
    reset() {
      ((this.tries = 0), clearTimeout(this.timer));
    }
    scheduleTimeout() {
      (clearTimeout(this.timer),
        (this.timer = setTimeout(
          () => {
            ((this.tries += 1), this.callback());
          },
          this.timerCalc(this.tries + 1),
        )));
    }
  },
  Channel = class {
    constructor(e, t, n) {
      ((this.state = CHANNEL_STATES.closed),
        (this.topic = e),
        (this.params = closure(t || {})),
        (this.socket = n),
        (this.bindings = []),
        (this.bindingRef = 0),
        (this.timeout = this.socket.timeout),
        (this.joinedOnce = !1),
        (this.joinPush = new Push(this, CHANNEL_EVENTS.join, this.params, this.timeout)),
        (this.pushBuffer = []),
        (this.stateChangeRefs = []),
        (this.rejoinTimer = new Timer(() => {
          this.socket.isConnected() && this.rejoin();
        }, this.socket.rejoinAfterMs)),
        this.stateChangeRefs.push(this.socket.onError(() => this.rejoinTimer.reset())),
        this.stateChangeRefs.push(
          this.socket.onOpen(() => {
            (this.rejoinTimer.reset(), this.isErrored() && this.rejoin());
          }),
        ),
        this.joinPush.receive('ok', () => {
          ((this.state = CHANNEL_STATES.joined),
            this.rejoinTimer.reset(),
            this.pushBuffer.forEach((e) => e.send()),
            (this.pushBuffer = []));
        }),
        this.joinPush.receive('error', (e) => {
          ((this.state = CHANNEL_STATES.errored),
            this.socket.hasLogger() && this.socket.log('channel', `error ${this.topic}`, e),
            this.socket.isConnected() && this.rejoinTimer.scheduleTimeout());
        }),
        this.onClose(() => {
          (this.rejoinTimer.reset(),
            this.socket.hasLogger() && this.socket.log('channel', `close ${this.topic}`),
            (this.state = CHANNEL_STATES.closed),
            this.socket.remove(this));
        }),
        this.onError((e) => {
          (this.socket.hasLogger() && this.socket.log('channel', `error ${this.topic}`, e),
            this.isJoining() && this.joinPush.reset(),
            (this.state = CHANNEL_STATES.errored),
            this.socket.isConnected() && this.rejoinTimer.scheduleTimeout());
        }),
        this.joinPush.receive('timeout', () => {
          (this.socket.hasLogger() &&
            this.socket.log('channel', `timeout ${this.topic}`, this.joinPush.timeout),
            new Push(this, CHANNEL_EVENTS.leave, closure({}), this.timeout).send(),
            (this.state = CHANNEL_STATES.errored),
            this.joinPush.reset(),
            this.socket.isConnected() && this.rejoinTimer.scheduleTimeout());
        }),
        this.on(CHANNEL_EVENTS.reply, (e, t) => {
          this.trigger(this.replyEventName(t), e);
        }));
    }
    join(e = this.timeout) {
      if (this.joinedOnce)
        throw Error(
          "tried to join multiple times. 'join' can only be called a single time per channel instance",
        );
      return ((this.timeout = e), (this.joinedOnce = !0), this.rejoin(), this.joinPush);
    }
    teardown() {
      (this.pushBuffer.forEach((e) => e.destroy()),
        (this.pushBuffer = []),
        this.rejoinTimer.reset(),
        this.joinPush.destroy(),
        (this.state = CHANNEL_STATES.closed),
        (this.bindings = []));
    }
    onClose(e) {
      this.on(CHANNEL_EVENTS.close, e);
    }
    onError(e) {
      return this.on(CHANNEL_EVENTS.error, (t) => e(t));
    }
    on(e, t) {
      let n = this.bindingRef++;
      return (
        this.bindings.push({
          event: e,
          ref: n,
          callback: t,
        }),
        n
      );
    }
    off(e, t) {
      this.bindings = this.bindings.filter((n) => n.event !== e || (t !== void 0 && t !== n.ref));
    }
    canPush() {
      return this.socket.isConnected() && this.isJoined();
    }
    push(e, t, n = this.timeout) {
      if (((t ||= {}), !this.joinedOnce))
        throw Error(
          `tried to push '${e}' to '${this.topic}' before joining. Use channel.join() before pushing events`,
        );
      let r = new Push(
        this,
        e,
        function () {
          return t;
        },
        n,
      );
      return (this.canPush() ? r.send() : (r.startTimeout(), this.pushBuffer.push(r)), r);
    }
    leave(e = this.timeout) {
      (this.rejoinTimer.reset(),
        this.joinPush.cancelTimeout(),
        (this.state = CHANNEL_STATES.leaving));
      let t = () => {
          (this.socket.hasLogger() && this.socket.log('channel', `leave ${this.topic}`),
            this.trigger(CHANNEL_EVENTS.close, 'leave'));
        },
        n = new Push(this, CHANNEL_EVENTS.leave, closure({}), e);
      return (
        n.receive('ok', () => t()).receive('timeout', () => t()),
        n.send(),
        this.canPush() || n.trigger('ok', {}),
        n
      );
    }
    onMessage(e, t, n) {
      return t;
    }
    filterBindings(e, t, n) {
      return !0;
    }
    isMember(e, t, n, r) {
      return this.topic === e
        ? r && r !== this.joinRef()
          ? (this.socket.hasLogger() &&
              this.socket.log('channel', 'dropping outdated message', {
                topic: e,
                event: t,
                payload: n,
                joinRef: r,
              }),
            !1)
          : !0
        : !1;
    }
    joinRef() {
      return this.joinPush.ref;
    }
    rejoin(e = this.timeout) {
      this.isLeaving() ||
        (this.socket.leaveOpenTopic(this.topic),
        (this.state = CHANNEL_STATES.joining),
        this.joinPush.resend(e));
    }
    trigger(e, t, n, r) {
      let i = this.onMessage(e, t, n, r);
      if (t && !i)
        throw Error('channel onMessage callbacks must return the payload, modified or unmodified');
      let a = this.bindings.filter((r) => r.event === e && this.filterBindings(r, t, n));
      for (let e = 0; e < a.length; e++) a[e].callback(i, n, r || this.joinRef());
    }
    replyEventName(e) {
      return `chan_reply_${e}`;
    }
    isClosed() {
      return this.state === CHANNEL_STATES.closed;
    }
    isErrored() {
      return this.state === CHANNEL_STATES.errored;
    }
    isJoined() {
      return this.state === CHANNEL_STATES.joined;
    }
    isJoining() {
      return this.state === CHANNEL_STATES.joining;
    }
    isLeaving() {
      return this.state === CHANNEL_STATES.leaving;
    }
  },
  Ajax = class {
    static request(e, t, n, r, i, a, o) {
      if (global$1.XDomainRequest) {
        let n = new global$1.XDomainRequest();
        return this.xdomainRequest(n, e, t, r, i, a, o);
      }
      if (global$1.XMLHttpRequest) {
        let s = new global$1.XMLHttpRequest();
        return this.xhrRequest(s, e, t, n, r, i, a, o);
      }
      if (global$1.fetch && global$1.AbortController) return this.fetchRequest(e, t, n, r, i, a, o);
      throw Error('No suitable XMLHttpRequest implementation found');
    }
    static fetchRequest(e, t, n, r, i, a, o) {
      let s = {
          method: e,
          headers: n,
          body: r,
        },
        c = null;
      return (
        i && ((c = new AbortController()), setTimeout(() => c.abort(), i), (s.signal = c.signal)),
        global$1
          .fetch(t, s)
          .then((e) => e.text())
          .then((e) => this.parseJSON(e))
          .then((e) => o && o(e))
          .catch((e) => {
            e.name === 'AbortError' && a ? a() : o && o(null);
          }),
        c
      );
    }
    static xdomainRequest(e, t, n, r, i, a, o) {
      return (
        (e.timeout = i),
        e.open(t, n),
        (e.onload = () => {
          let t = this.parseJSON(e.responseText);
          o && o(t);
        }),
        a && (e.ontimeout = a),
        (e.onprogress = () => {}),
        e.send(r),
        e
      );
    }
    static xhrRequest(e, t, n, r, i, a, o, s) {
      (e.open(t, n, !0), (e.timeout = a));
      for (let [t, n] of Object.entries(r)) e.setRequestHeader(t, n);
      return (
        (e.onerror = () => s && s(null)),
        (e.onreadystatechange = () => {
          e.readyState === XHR_STATES.complete && s && s(this.parseJSON(e.responseText));
        }),
        o && (e.ontimeout = o),
        e.send(i),
        e
      );
    }
    static parseJSON(e) {
      if (!e || e === '') return null;
      try {
        return JSON.parse(e);
      } catch {
        return (console && console.log('failed to parse JSON response', e), null);
      }
    }
    static serialize(e, t) {
      let n = [];
      for (var r in e) {
        if (!Object.prototype.hasOwnProperty.call(e, r)) continue;
        let i = t ? `${t}[${r}]` : r,
          a = e[r];
        typeof a == 'object'
          ? n.push(this.serialize(a, i))
          : n.push(encodeURIComponent(i) + '=' + encodeURIComponent(a));
      }
      return n.join('&');
    }
    static appendParams(e, t) {
      return Object.keys(t).length === 0
        ? e
        : `${e}${e.match(/\?/) ? '&' : '?'}${this.serialize(t)}`;
    }
  },
  arrayBufferToBase64 = (e) => {
    let t = '',
      n = new Uint8Array(e),
      r = n.byteLength;
    for (let e = 0; e < r; e++) t += String.fromCharCode(n[e]);
    return btoa(t);
  },
  LongPoll = class {
    constructor(e, t) {
      (t &&
        t.length === 2 &&
        t[1].startsWith(AUTH_TOKEN_PREFIX) &&
        (this.authToken = atob(t[1].slice(AUTH_TOKEN_PREFIX.length))),
        (this.endPoint = null),
        (this.token = null),
        (this.skipHeartbeat = !0),
        (this.reqs = /* @__PURE__ */ new Set()),
        (this.awaitingBatchAck = !1),
        (this.currentBatch = null),
        (this.currentBatchTimer = null),
        (this.batchBuffer = []),
        (this.onopen = function () {}),
        (this.onerror = function () {}),
        (this.onmessage = function () {}),
        (this.onclose = function () {}),
        (this.pollEndpoint = this.normalizeEndpoint(e)),
        (this.readyState = SOCKET_STATES.connecting),
        setTimeout(() => this.poll(), 0));
    }
    normalizeEndpoint(e) {
      return e
        .replace('ws://', 'http://')
        .replace('wss://', 'https://')
        .replace(RegExp('(.*)/' + TRANSPORTS.websocket), '$1/' + TRANSPORTS.longpoll);
    }
    endpointURL() {
      return Ajax.appendParams(this.pollEndpoint, { token: this.token });
    }
    closeAndRetry(e, t, n) {
      (this.close(e, t, n), (this.readyState = SOCKET_STATES.connecting));
    }
    ontimeout() {
      (this.onerror('timeout'), this.closeAndRetry(1005, 'timeout', !1));
    }
    isActive() {
      return this.readyState === SOCKET_STATES.open || this.readyState === SOCKET_STATES.connecting;
    }
    poll() {
      let e = { Accept: 'application/json' };
      (this.authToken && (e['X-Phoenix-AuthToken'] = this.authToken),
        this.ajax(
          'GET',
          e,
          null,
          () => this.ontimeout(),
          (e) => {
            if (e) {
              var { status: t, token: n, messages: r } = e;
              if (t === 410 && this.token !== null) {
                (this.onerror(410), this.closeAndRetry(3410, 'session_gone', !1));
                return;
              }
              this.token = n;
            } else t = 0;
            switch (t) {
              case 200:
                (r.forEach((e) => {
                  setTimeout(() => this.onmessage({ data: e }), 0);
                }),
                  this.poll());
                break;
              case 204:
                this.poll();
                break;
              case 410:
                ((this.readyState = SOCKET_STATES.open), this.onopen({}), this.poll());
                break;
              case 403:
                (this.onerror(403), this.close(1008, 'forbidden', !1));
                break;
              case 0:
              case 500:
                (this.onerror(500), this.closeAndRetry(1011, 'internal server error', 500));
                break;
              default:
                throw Error(`unhandled poll status ${t}`);
            }
          },
        ));
    }
    send(e) {
      (typeof e != 'string' && (e = arrayBufferToBase64(e)),
        this.currentBatch
          ? this.currentBatch.push(e)
          : this.awaitingBatchAck
            ? this.batchBuffer.push(e)
            : ((this.currentBatch = [e]),
              (this.currentBatchTimer = setTimeout(() => {
                (this.batchSend(this.currentBatch), (this.currentBatch = null));
              }, 0))));
    }
    batchSend(e, t = 0) {
      this.awaitingBatchAck = !0;
      let n = t + MAX_LONGPOLL_BATCH_SIZE,
        r = e.slice(t, n);
      this.ajax(
        'POST',
        { 'Content-Type': 'application/x-ndjson' },
        r.join('\n'),
        () => this.onerror('timeout'),
        (t) => {
          !t || t.status !== 200
            ? ((this.awaitingBatchAck = !1),
              this.onerror(t && t.status),
              this.closeAndRetry(1011, 'internal server error', !1))
            : n < e.length
              ? this.batchSend(e, n)
              : this.batchBuffer.length > 0
                ? (this.batchSend(this.batchBuffer), (this.batchBuffer = []))
                : (this.awaitingBatchAck = !1);
        },
      );
    }
    close(e, t, n) {
      for (let e of this.reqs) e.abort();
      this.readyState = SOCKET_STATES.closed;
      let r = Object.assign(
        {
          code: 1e3,
          reason: void 0,
          wasClean: !0,
        },
        {
          code: e,
          reason: t,
          wasClean: n,
        },
      );
      ((this.batchBuffer = []),
        clearTimeout(this.currentBatchTimer),
        (this.currentBatchTimer = null),
        typeof CloseEvent < 'u' ? this.onclose(new CloseEvent('close', r)) : this.onclose(r));
    }
    ajax(e, t, n, r, i) {
      let a;
      ((a = Ajax.request(
        e,
        this.endpointURL(),
        t,
        n,
        this.timeout,
        () => {
          (this.reqs.delete(a), r());
        },
        (e) => {
          (this.reqs.delete(a), this.isActive() && i(e));
        },
      )),
        this.reqs.add(a));
    }
  },
  Presence = class e {
    constructor(t, n = {}) {
      let r = n.events || {
        state: 'presence_state',
        diff: 'presence_diff',
      };
      ((this.state = /* @__PURE__ */ Object.create(null)),
        (this.pendingDiffs = []),
        (this.channel = t),
        (this.joinRef = null),
        (this.caller = {
          onJoin: function () {},
          onLeave: function () {},
          onSync: function () {},
        }),
        this.channel.on(r.state, (t) => {
          let { onJoin: n, onLeave: r, onSync: i } = this.caller;
          ((this.joinRef = this.channel.joinRef()),
            (this.state = e.syncState(this.state, t, n, r)),
            this.pendingDiffs.forEach((t) => {
              this.state = e.syncDiff(this.state, t, n, r);
            }),
            (this.pendingDiffs = []),
            i());
        }),
        this.channel.on(r.diff, (t) => {
          let { onJoin: n, onLeave: r, onSync: i } = this.caller;
          this.inPendingSyncState()
            ? this.pendingDiffs.push(t)
            : ((this.state = e.syncDiff(this.state, t, n, r)), i());
        }));
    }
    onJoin(e) {
      this.caller.onJoin = e;
    }
    onLeave(e) {
      this.caller.onLeave = e;
    }
    onSync(e) {
      this.caller.onSync = e;
    }
    list(t) {
      return e.list(this.state, t);
    }
    inPendingSyncState() {
      return !this.joinRef || this.joinRef !== this.channel.joinRef();
    }
    static syncState(e, t, n, r) {
      let i = this.toNullProtoObj(this.clone(e));
      t = this.toNullProtoObj(t);
      let a = /* @__PURE__ */ Object.create(null),
        o = /* @__PURE__ */ Object.create(null);
      return (
        this.map(i, (e, n) => {
          t[e] || (o[e] = n);
        }),
        this.map(t, (e, t) => {
          let n = i[e];
          if (n) {
            let r = t.metas.map((e) => e.phx_ref),
              i = n.metas.map((e) => e.phx_ref),
              s = t.metas.filter((e) => i.indexOf(e.phx_ref) < 0),
              c = n.metas.filter((e) => r.indexOf(e.phx_ref) < 0);
            (s.length > 0 && ((a[e] = t), (a[e].metas = s)),
              c.length > 0 && ((o[e] = this.clone(n)), (o[e].metas = c)));
          } else a[e] = t;
        }),
        this.syncDiff(
          i,
          {
            joins: a,
            leaves: o,
          },
          n,
          r,
        )
      );
    }
    static syncDiff(e, t, n, r) {
      e = this.toNullProtoObj(e);
      let { joins: i, leaves: a } = this.clone(t);
      return (
        (n ||= function () {}),
        (r ||= function () {}),
        this.map(i, (t, r) => {
          let i = e[t];
          if (((e[t] = this.clone(r)), i)) {
            let n = e[t].metas.map((e) => e.phx_ref),
              r = i.metas.filter((e) => n.indexOf(e.phx_ref) < 0);
            e[t].metas.unshift(...r);
          }
          n(t, i, r);
        }),
        this.map(a, (t, n) => {
          let i = e[t];
          if (!i) return;
          let a = n.metas.map((e) => e.phx_ref);
          ((i.metas = i.metas.filter((e) => a.indexOf(e.phx_ref) < 0)),
            r(t, i, n),
            i.metas.length === 0 && delete e[t]);
        }),
        e
      );
    }
    static list(e, t) {
      return (
        (t ||= function (e, t) {
          return t;
        }),
        this.map(e, (e, n) => t(e, n))
      );
    }
    static map(e, t) {
      return Object.getOwnPropertyNames(e).map((n) => t(n, e[n]));
    }
    static toNullProtoObj(e) {
      if (Object.getPrototypeOf(e) === null) return e;
      let t = /* @__PURE__ */ Object.create(null);
      return (
        Object.getOwnPropertyNames(e).forEach((n) => {
          t[n] = e[n];
        }),
        t
      );
    }
    static clone(e) {
      return JSON.parse(JSON.stringify(e));
    }
  },
  serializer_default = {
    HEADER_LENGTH: 1,
    META_LENGTH: 4,
    KINDS: {
      push: 0,
      reply: 1,
      broadcast: 2,
    },
    encode(e, t) {
      if (e.payload.constructor === ArrayBuffer) return t(this.binaryEncode(e));
      {
        let n = [e.join_ref, e.ref, e.topic, e.event, e.payload];
        return t(JSON.stringify(n));
      }
    },
    decode(e, t) {
      if (e.constructor === ArrayBuffer) return t(this.binaryDecode(e));
      {
        let [n, r, i, a, o] = JSON.parse(e);
        return t({
          join_ref: n,
          ref: r,
          topic: i,
          event: a,
          payload: o,
        });
      }
    },
    binaryEncode(e) {
      let { join_ref: t, ref: n, event: r, topic: i, payload: a } = e,
        o = new TextEncoder(),
        s = o.encode(t),
        c = o.encode(n),
        l = o.encode(i),
        u = o.encode(r);
      (this.assertFieldSize(s.byteLength, 'join_ref'),
        this.assertFieldSize(c.byteLength, 'ref'),
        this.assertFieldSize(l.byteLength, 'topic'),
        this.assertFieldSize(u.byteLength, 'event'));
      let d = this.META_LENGTH + s.byteLength + c.byteLength + l.byteLength + u.byteLength,
        f = new ArrayBuffer(this.HEADER_LENGTH + d),
        p = new Uint8Array(f),
        h = new DataView(f),
        g = 0;
      (h.setUint8(g++, this.KINDS.push),
        h.setUint8(g++, s.byteLength),
        h.setUint8(g++, c.byteLength),
        h.setUint8(g++, l.byteLength),
        h.setUint8(g++, u.byteLength),
        p.set(s, g),
        (g += s.byteLength),
        p.set(c, g),
        (g += c.byteLength),
        p.set(l, g),
        (g += l.byteLength),
        p.set(u, g),
        (g += u.byteLength));
      var v = new Uint8Array(f.byteLength + a.byteLength);
      return (v.set(p, 0), v.set(new Uint8Array(a), f.byteLength), v.buffer);
    },
    assertFieldSize(e, t) {
      if (e > 255)
        throw Error(
          `unable to convert ${t} to binary: must be less than or equal to 255 bytes, but is ${e} bytes`,
        );
    },
    binaryDecode(e) {
      let t = new DataView(e),
        n = t.getUint8(0),
        r = new TextDecoder();
      switch (n) {
        case this.KINDS.push:
          return this.decodePush(e, t, r);
        case this.KINDS.reply:
          return this.decodeReply(e, t, r);
        case this.KINDS.broadcast:
          return this.decodeBroadcast(e, t, r);
      }
    },
    decodePush(e, t, n) {
      let r = t.getUint8(1),
        i = t.getUint8(2),
        a = t.getUint8(3),
        o = this.HEADER_LENGTH + this.META_LENGTH - 1,
        s = n.decode(e.slice(o, o + r));
      o += r;
      let c = n.decode(e.slice(o, o + i));
      o += i;
      let l = n.decode(e.slice(o, o + a));
      return (
        (o += a),
        {
          join_ref: s,
          ref: null,
          topic: c,
          event: l,
          payload: e.slice(o, e.byteLength),
        }
      );
    },
    decodeReply(e, t, n) {
      let r = t.getUint8(1),
        i = t.getUint8(2),
        a = t.getUint8(3),
        o = t.getUint8(4),
        s = this.HEADER_LENGTH + this.META_LENGTH,
        c = n.decode(e.slice(s, s + r));
      s += r;
      let l = n.decode(e.slice(s, s + i));
      s += i;
      let u = n.decode(e.slice(s, s + a));
      s += a;
      let d = n.decode(e.slice(s, s + o));
      s += o;
      let f = {
        status: d,
        response: e.slice(s, e.byteLength),
      };
      return {
        join_ref: c,
        ref: l,
        topic: u,
        event: CHANNEL_EVENTS.reply,
        payload: f,
      };
    },
    decodeBroadcast(e, t, n) {
      let r = t.getUint8(1),
        i = t.getUint8(2),
        a = this.HEADER_LENGTH + 2,
        o = n.decode(e.slice(a, a + r));
      a += r;
      let s = n.decode(e.slice(a, a + i));
      return (
        (a += i),
        {
          join_ref: null,
          ref: null,
          topic: o,
          event: s,
          payload: e.slice(a, e.byteLength),
        }
      );
    },
  },
  Socket = class {
    constructor(e, t = {}) {
      ((this.stateChangeCallbacks = {
        open: [],
        close: [],
        error: [],
        message: [],
      }),
        (this.channels = []),
        (this.sendBuffer = []),
        (this.ref = 0),
        (this.fallbackRef = null),
        (this.timeout = t.timeout || DEFAULT_TIMEOUT),
        (this.transport = t.transport || global$1.WebSocket || LongPoll),
        (this.conn = void 0),
        (this.primaryPassedHealthCheck = !1),
        (this.longPollFallbackMs = t.longPollFallbackMs),
        (this.fallbackTimer = null));
      let n = null;
      try {
        n = global$1 && global$1.sessionStorage;
      } catch {}
      ((this.sessionStore = t.sessionStorage || n),
        (this.establishedConnections = 0),
        (this.defaultEncoder = serializer_default.encode.bind(serializer_default)),
        (this.defaultDecoder = serializer_default.decode.bind(serializer_default)),
        (this.closeWasClean = !0),
        (this.disconnecting = !1),
        (this.binaryType = t.binaryType || 'arraybuffer'),
        (this.connectClock = 1),
        (this.pageHidden = !1),
        (this.encode = void 0),
        (this.decode = void 0),
        this.transport === LongPoll
          ? ((this.encode = this.defaultEncoder), (this.decode = this.defaultDecoder))
          : ((this.encode = t.encode || this.defaultEncoder),
            (this.decode = t.decode || this.defaultDecoder)));
      let r = null;
      (phxWindow &&
        phxWindow.addEventListener &&
        (phxWindow.addEventListener('pagehide', (e) => {
          this.conn && (this.disconnect(), (r = this.connectClock));
        }),
        phxWindow.addEventListener('pageshow', (e) => {
          r === this.connectClock && ((r = null), this.connect());
        }),
        phxWindow.addEventListener('visibilitychange', () => {
          document.visibilityState === 'hidden'
            ? (this.pageHidden = !0)
            : ((this.pageHidden = !1),
              !this.isConnected() && !this.closeWasClean && this.teardown(() => this.connect()));
        })),
        (this.heartbeatIntervalMs = t.heartbeatIntervalMs || 3e4),
        (this.autoSendHeartbeat = t.autoSendHeartbeat ?? !0),
        (this.heartbeatCallback = t.heartbeatCallback ?? (() => {})),
        (this.rejoinAfterMs = (e) =>
          t.rejoinAfterMs ? t.rejoinAfterMs(e) : [1e3, 2e3, 5e3][e - 1] || 1e4),
        (this.reconnectAfterMs = (e) =>
          t.reconnectAfterMs
            ? t.reconnectAfterMs(e)
            : [10, 50, 100, 150, 200, 250, 500, 1e3, 2e3][e - 1] || 5e3),
        (this.logger = t.logger || null),
        !this.logger &&
          t.debug &&
          (this.logger = (e, t, n) => {
            console.log(`${e}: ${t}`, n);
          }),
        (this.longpollerTimeout = t.longpollerTimeout || 2e4),
        (this.params = closure(t.params || {})),
        (this.endPoint = `${e}/${TRANSPORTS.websocket}`),
        (this.vsn = t.vsn || DEFAULT_VSN),
        (this.heartbeatTimeoutTimer = null),
        (this.heartbeatTimer = null),
        (this.heartbeatSentAt = null),
        (this.pendingHeartbeatRef = null),
        (this.reconnectTimer = new Timer(() => {
          if (this.pageHidden) {
            (this.log('Not reconnecting as page is hidden!'), this.teardown());
            return;
          }
          this.teardown(async () => {
            (t.beforeReconnect && (await t.beforeReconnect()), this.connect());
          });
        }, this.reconnectAfterMs)),
        (this.authToken = t.authToken && closure(t.authToken)));
    }
    getLongPollTransport() {
      return LongPoll;
    }
    replaceTransport(e) {
      (this.connectClock++,
        (this.closeWasClean = !0),
        clearTimeout(this.fallbackTimer),
        this.reconnectTimer.reset(),
        (this.conn &&= (this.conn.close(), null)),
        (this.transport = e));
    }
    protocol() {
      return location.protocol.match(/^https/) ? 'wss' : 'ws';
    }
    endPointURL() {
      let e = Ajax.appendParams(Ajax.appendParams(this.endPoint, this.params()), { vsn: this.vsn });
      return e.charAt(0) === '/'
        ? e.charAt(1) === '/'
          ? `${this.protocol()}:${e}`
          : `${this.protocol()}://${location.host}${e}`
        : e;
    }
    disconnect(e, t, n) {
      (this.connectClock++,
        (this.disconnecting = !0),
        (this.closeWasClean = !0),
        clearTimeout(this.fallbackTimer),
        this.reconnectTimer.reset(),
        this.teardown(
          () => {
            ((this.disconnecting = !1), e && e());
          },
          t,
          n,
        ));
    }
    connect(e) {
      (e &&
        (console &&
          console.log(
            'passing params to connect is deprecated. Instead pass :params to the Socket constructor',
          ),
        (this.params = closure(e))),
        !(this.conn && !this.disconnecting) &&
          (this.longPollFallbackMs && this.transport !== LongPoll
            ? this.connectWithFallback(LongPoll, this.longPollFallbackMs)
            : this.transportConnect()));
    }
    log(e, t, n) {
      this.logger && this.logger(e, t, n);
    }
    hasLogger() {
      return this.logger !== null;
    }
    onOpen(e) {
      let t = this.makeRef();
      return (this.stateChangeCallbacks.open.push([t, e]), t);
    }
    onClose(e) {
      let t = this.makeRef();
      return (this.stateChangeCallbacks.close.push([t, e]), t);
    }
    onError(e) {
      let t = this.makeRef();
      return (this.stateChangeCallbacks.error.push([t, e]), t);
    }
    onMessage(e) {
      let t = this.makeRef();
      return (this.stateChangeCallbacks.message.push([t, e]), t);
    }
    onHeartbeat(e) {
      this.heartbeatCallback = e;
    }
    ping(e) {
      if (!this.isConnected()) return !1;
      let t = this.makeRef(),
        n = Date.now();
      this.push({
        topic: 'phoenix',
        event: 'heartbeat',
        payload: {},
        ref: t,
      });
      let r = this.onMessage((i) => {
        i.ref === t && (this.off([r]), e(Date.now() - n));
      });
      return !0;
    }
    transportName(e) {
      switch (e) {
        case LongPoll:
          return 'LongPoll';
        default:
          return e.name;
      }
    }
    transportConnect() {
      (this.connectClock++, (this.closeWasClean = !1));
      let e;
      (this.authToken &&
        (e = ['phoenix', `${AUTH_TOKEN_PREFIX}${btoa(this.authToken()).replace(/=/g, '')}`]),
        (this.conn = new this.transport(this.endPointURL(), e)),
        (this.conn.binaryType = this.binaryType),
        (this.conn.timeout = this.longpollerTimeout),
        (this.conn.onopen = () => this.onConnOpen()),
        (this.conn.onerror = (e) => this.onConnError(e)),
        (this.conn.onmessage = (e) => this.onConnMessage(e)),
        (this.conn.onclose = (e) => this.onConnClose(e)));
    }
    getSession(e) {
      return this.sessionStore && this.sessionStore.getItem(e);
    }
    storeSession(e, t) {
      this.sessionStore && this.sessionStore.setItem(e, t);
    }
    connectWithFallback(e, t = 2500) {
      clearTimeout(this.fallbackTimer);
      let n = !1,
        r = !0,
        i,
        a,
        o = this.transportName(e),
        s = (t) => {
          (this.log('transport', `falling back to ${o}...`, t),
            this.off([i, a]),
            (r = !1),
            this.replaceTransport(e),
            this.transportConnect());
        };
      if (this.getSession(`phx:fallback:${o}`)) return s('memorized');
      ((this.fallbackTimer = setTimeout(s, t)),
        (a = this.onError((e) => {
          (this.log('transport', 'error', e), r && !n && (clearTimeout(this.fallbackTimer), s(e)));
        })),
        this.fallbackRef && this.off([this.fallbackRef]),
        (this.fallbackRef = this.onOpen(() => {
          if (((n = !0), !r)) {
            let t = this.transportName(e);
            return (
              this.primaryPassedHealthCheck || this.storeSession(`phx:fallback:${t}`, 'true'),
              this.log('transport', `established ${t} fallback`)
            );
          }
          (clearTimeout(this.fallbackTimer),
            (this.fallbackTimer = setTimeout(s, t)),
            this.ping((e) => {
              (this.log('transport', 'connected to primary after', e),
                (this.primaryPassedHealthCheck = !0),
                clearTimeout(this.fallbackTimer));
            }));
        })),
        this.transportConnect());
    }
    clearHeartbeats() {
      (clearTimeout(this.heartbeatTimer), clearTimeout(this.heartbeatTimeoutTimer));
    }
    onConnOpen() {
      (this.hasLogger() && this.log('transport', `connected to ${this.endPointURL()}`),
        (this.closeWasClean = !1),
        (this.disconnecting = !1),
        this.establishedConnections++,
        this.flushSendBuffer(),
        this.reconnectTimer.reset(),
        this.autoSendHeartbeat && this.resetHeartbeat(),
        this.triggerStateCallbacks('open'));
    }
    heartbeatTimeout() {
      if (this.pendingHeartbeatRef) {
        ((this.pendingHeartbeatRef = null),
          (this.heartbeatSentAt = null),
          this.hasLogger() &&
            this.log('transport', 'heartbeat timeout. Attempting to re-establish connection'));
        try {
          this.heartbeatCallback('timeout');
        } catch (e) {
          this.log('error', 'error in heartbeat callback', e);
        }
        (this.triggerChanError(/* @__PURE__ */ Error('heartbeat timeout')),
          (this.closeWasClean = !1),
          this.teardown(
            () => this.reconnectTimer.scheduleTimeout(),
            WS_CLOSE_NORMAL,
            'heartbeat timeout',
          ));
      }
    }
    resetHeartbeat() {
      (this.conn && this.conn.skipHeartbeat) ||
        ((this.pendingHeartbeatRef = null),
        this.clearHeartbeats(),
        (this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs)));
    }
    teardown(e, t, n) {
      if (!this.conn) return e && e();
      let r = this.conn;
      this.waitForBufferDone(r, () => {
        (t ? r.close(t, n || '') : r.close(),
          this.waitForSocketClosed(r, () => {
            (this.conn === r &&
              ((this.conn.onopen = function () {}),
              (this.conn.onerror = function () {}),
              (this.conn.onmessage = function () {}),
              (this.conn.onclose = function () {}),
              (this.conn = null)),
              e && e());
          }));
      });
    }
    waitForBufferDone(e, t, n = 1) {
      if (n === 5 || !e.bufferedAmount) {
        t();
        return;
      }
      setTimeout(() => {
        this.waitForBufferDone(e, t, n + 1);
      }, 150 * n);
    }
    waitForSocketClosed(e, t, n = 1) {
      if (n === 5 || e.readyState === SOCKET_STATES.closed) {
        t();
        return;
      }
      setTimeout(() => {
        this.waitForSocketClosed(e, t, n + 1);
      }, 150 * n);
    }
    onConnClose(e) {
      (this.conn && (this.conn.onclose = () => {}),
        this.hasLogger() && this.log('transport', 'close', e),
        this.triggerChanError(e),
        this.clearHeartbeats(),
        this.closeWasClean || this.reconnectTimer.scheduleTimeout(),
        this.triggerStateCallbacks('close', e));
    }
    onConnError(e) {
      this.hasLogger() && this.log('transport', 'error', e);
      let t = this.transport,
        n = this.establishedConnections;
      (this.triggerStateCallbacks('error', e, t, n),
        (t === this.transport || n > 0) && this.triggerChanError(e));
    }
    triggerChanError(e) {
      this.channels.forEach((t) => {
        t.isErrored() || t.isLeaving() || t.isClosed() || t.trigger(CHANNEL_EVENTS.error, e);
      });
    }
    connectionState() {
      switch (this.conn && this.conn.readyState) {
        case SOCKET_STATES.connecting:
          return 'connecting';
        case SOCKET_STATES.open:
          return 'open';
        case SOCKET_STATES.closing:
          return 'closing';
        default:
          return 'closed';
      }
    }
    isConnected() {
      return this.connectionState() === 'open';
    }
    remove(e) {
      (this.off(e.stateChangeRefs), (this.channels = this.channels.filter((t) => t !== e)));
    }
    off(e) {
      for (let t in this.stateChangeCallbacks)
        this.stateChangeCallbacks[t] = this.stateChangeCallbacks[t].filter(
          ([t]) => e.indexOf(t) === -1,
        );
    }
    channel(e, t = {}) {
      let n = new Channel(e, t, this);
      return (this.channels.push(n), n);
    }
    push(e) {
      if (this.hasLogger()) {
        let { topic: t, event: n, payload: r, ref: i, join_ref: a } = e;
        this.log('push', `${t} ${n} (${a}, ${i})`, r);
      }
      this.isConnected()
        ? this.encode(e, (e) => this.conn.send(e))
        : this.sendBuffer.push(() => this.encode(e, (e) => this.conn.send(e)));
    }
    makeRef() {
      let e = this.ref + 1;
      return ((this.ref = e === this.ref ? 0 : e), this.ref.toString());
    }
    sendHeartbeat() {
      if (!this.isConnected()) {
        try {
          this.heartbeatCallback('disconnected');
        } catch (e) {
          this.log('error', 'error in heartbeat callback', e);
        }
        return;
      }
      if (this.pendingHeartbeatRef) {
        this.heartbeatTimeout();
        return;
      }
      ((this.pendingHeartbeatRef = this.makeRef()),
        (this.heartbeatSentAt = Date.now()),
        this.push({
          topic: 'phoenix',
          event: 'heartbeat',
          payload: {},
          ref: this.pendingHeartbeatRef,
        }));
      try {
        this.heartbeatCallback('sent');
      } catch (e) {
        this.log('error', 'error in heartbeat callback', e);
      }
      this.heartbeatTimeoutTimer = setTimeout(
        () => this.heartbeatTimeout(),
        this.heartbeatIntervalMs,
      );
    }
    flushSendBuffer() {
      this.isConnected() &&
        this.sendBuffer.length > 0 &&
        (this.sendBuffer.forEach((e) => e()), (this.sendBuffer = []));
    }
    onConnMessage(e) {
      this.decode(e.data, (e) => {
        let { topic: t, event: n, payload: r, ref: i, join_ref: a } = e;
        if (i && i === this.pendingHeartbeatRef) {
          let e = this.heartbeatSentAt ? Date.now() - this.heartbeatSentAt : void 0;
          this.clearHeartbeats();
          try {
            this.heartbeatCallback(r.status === 'ok' ? 'ok' : 'error', e);
          } catch (e) {
            this.log('error', 'error in heartbeat callback', e);
          }
          ((this.pendingHeartbeatRef = null),
            (this.heartbeatSentAt = null),
            this.autoSendHeartbeat &&
              (this.heartbeatTimer = setTimeout(
                () => this.sendHeartbeat(),
                this.heartbeatIntervalMs,
              )));
        }
        this.hasLogger() &&
          this.log(
            'receive',
            `${r.status || ''} ${t} ${n} ${(i && '(' + i + ')') || ''}`.trim(),
            r,
          );
        for (let e = 0; e < this.channels.length; e++) {
          let o = this.channels[e];
          o.isMember(t, n, r, a) && o.trigger(n, r, i, a);
        }
        this.triggerStateCallbacks('message', e);
      });
    }
    triggerStateCallbacks(e, ...t) {
      try {
        this.stateChangeCallbacks[e].forEach(([n, r]) => {
          try {
            r(...t);
          } catch (t) {
            this.log('error', `error in ${e} callback`, t);
          }
        });
      } catch (t) {
        this.log('error', `error triggering ${e} callbacks`, t);
      }
    }
    leaveOpenTopic(e) {
      let t = this.channels.find((t) => t.topic === e && (t.isJoined() || t.isJoining()));
      t && (this.hasLogger() && this.log('transport', `leaving duplicate topic "${e}"`), t.leave());
    }
  },
  PresenceAdapter = class e {
    constructor(t, n) {
      let r = phoenixPresenceOptions(n);
      ((this.presence = new Presence(t.getChannel(), r)),
        this.presence.onJoin((n, r, i) => {
          let a = e.onJoinPayload(n, r, i);
          t.getChannel().trigger('presence', a);
        }),
        this.presence.onLeave((n, r, i) => {
          let a = e.onLeavePayload(n, r, i);
          t.getChannel().trigger('presence', a);
        }),
        this.presence.onSync(() => {
          t.getChannel().trigger('presence', { event: 'sync' });
        }));
    }
    get state() {
      return e.transformState(this.presence.state);
    }
    static transformState(e) {
      return (
        (e = cloneState(e)),
        Object.getOwnPropertyNames(e).reduce((t, n) => {
          let r = e[n];
          return ((t[n] = transformState(r)), t);
        }, {})
      );
    }
    static onJoinPayload(e, t, n) {
      return {
        event: 'join',
        key: e,
        currentPresences: parseCurrentPresences(t),
        newPresences: transformState(n),
      };
    }
    static onLeavePayload(e, t, n) {
      return {
        event: 'leave',
        key: e,
        currentPresences: parseCurrentPresences(t),
        leftPresences: transformState(n),
      };
    }
  };
function transformState(e) {
  return e.metas.map((e) => {
    let t = Object.getOwnPropertyDescriptors(e),
      n = Object.defineProperties({}, t);
    return ((n.presence_ref = n.phx_ref), delete n.phx_ref, delete n.phx_ref_prev, n);
  });
}
function cloneState(e) {
  return JSON.parse(JSON.stringify(e));
}
function phoenixPresenceOptions(e) {
  return e?.events && { events: e.events };
}
function parseCurrentPresences(e) {
  return e?.metas ? transformState(e) : [];
}
//#endregion
//#region node_modules/@supabase/realtime-js/dist/module/RealtimePresence.js
var REALTIME_PRESENCE_LISTEN_EVENTS;
(function (e) {
  ((e.SYNC = 'sync'), (e.JOIN = 'join'), (e.LEAVE = 'leave'));
})((REALTIME_PRESENCE_LISTEN_EVENTS ||= {}));
var RealtimePresence = class {
  get state() {
    return this.presenceAdapter.state;
  }
  constructor(e, t) {
    ((this.channel = e),
      (this.presenceAdapter = new PresenceAdapter(this.channel.channelAdapter, t)));
  }
};
//#endregion
//#region node_modules/@supabase/realtime-js/dist/module/lib/normalizeChannelError.js
function normalizeChannelError(e) {
  if (e instanceof Error) return e;
  if (typeof e == 'string') return Error(e);
  if (e && typeof e == 'object') {
    let t = e;
    if (typeof t.code == 'number') {
      let n = typeof t.reason == 'string' && t.reason ? ` (${t.reason})` : '';
      return Error(`socket closed: ${t.code}${n}`, { cause: e });
    }
    return Error('channel error: transport failure', { cause: e });
  }
  return /* @__PURE__ */ Error('channel error: connection lost');
}
//#endregion
//#region node_modules/@supabase/realtime-js/dist/module/phoenix/channelAdapter.js
var ChannelAdapter = class {
  constructor(e, t, n) {
    let r = phoenixChannelParams(n);
    ((this.channel = e.getSocket().channel(t, r)), (this.socket = e));
  }
  get state() {
    return this.channel.state;
  }
  set state(e) {
    this.channel.state = e;
  }
  get joinedOnce() {
    return this.channel.joinedOnce;
  }
  get joinPush() {
    return this.channel.joinPush;
  }
  get rejoinTimer() {
    return this.channel.rejoinTimer;
  }
  on(e, t) {
    return this.channel.on(e, t);
  }
  off(e, t) {
    this.channel.off(e, t);
  }
  subscribe(e) {
    return this.channel.join(e);
  }
  unsubscribe(e) {
    return this.channel.leave(e);
  }
  teardown() {
    this.channel.teardown();
  }
  onClose(e) {
    this.channel.onClose(e);
  }
  onError(e) {
    return this.channel.onError(e);
  }
  push(e, t, n) {
    let r;
    try {
      r = this.channel.push(e, t, n);
    } catch {
      throw Error(
        `tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`,
      );
    }
    if (this.channel.pushBuffer.length > 100) {
      let e = this.channel.pushBuffer.shift();
      (e.cancelTimeout(),
        this.socket.log(
          'channel',
          `discarded push due to buffer overflow: ${e.event}`,
          e.payload(),
        ));
    }
    return r;
  }
  updateJoinPayload(e) {
    let t = this.channel.joinPush.payload();
    this.channel.joinPush.payload = () => Object.assign(Object.assign({}, t), e);
  }
  canPush() {
    return this.socket.isConnected() && this.state === CHANNEL_STATES$1.joined;
  }
  isJoined() {
    return this.state === CHANNEL_STATES$1.joined;
  }
  isJoining() {
    return this.state === CHANNEL_STATES$1.joining;
  }
  isClosed() {
    return this.state === CHANNEL_STATES$1.closed;
  }
  isLeaving() {
    return this.state === CHANNEL_STATES$1.leaving;
  }
  updateFilterBindings(e) {
    this.channel.filterBindings = e;
  }
  updatePayloadTransform(e) {
    this.channel.onMessage = e;
  }
  getChannel() {
    return this.channel;
  }
};
function phoenixChannelParams(e) {
  return {
    config: Object.assign(
      {
        broadcast: {
          ack: !1,
          self: !1,
        },
        presence: {
          key: '',
          enabled: !1,
        },
        private: !1,
      },
      e.config,
    ),
  };
}
//#endregion
//#region node_modules/@supabase/realtime-js/dist/module/RealtimePostgresFilterBuilder.js
var PostgrestReservedCharsRegexp = /[,()"\\]/,
  needsQuoting = (e) => PostgrestReservedCharsRegexp.test(e) || e !== e.trim(),
  quote = (e) => `"${e.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`,
  serializeScalar = (e) => {
    let t = e === null ? 'null' : String(e);
    return needsQuoting(t) ? quote(t) : t;
  },
  serializeIsValue = (e) => (e === null ? 'null' : String(e)),
  serialize = (e, t) => {
    if (e === 'in') {
      let e = Array.isArray(t) ? t : [t];
      if (e.length === 0) throw Error('Realtime `in` filter requires at least one value.');
      return `in.(${Array.from(new Set(e))
        .map((e) => serializeScalar(e))
        .join(',')})`;
    }
    return e === 'is' ? `is.${serializeIsValue(t)}` : `${e}.${serializeScalar(t)}`;
  },
  RealtimePostgresFilterBuilder = class {
    constructor() {
      this.filters = [];
    }
    add(e, t, n, r = !1) {
      let i = r ? 'not.' : '';
      return (this.filters.push(`${e}=${i}${serialize(t, n)}`), this);
    }
    eq(e, t) {
      return this.add(e, 'eq', t);
    }
    neq(e, t) {
      return this.add(e, 'neq', t);
    }
    gt(e, t) {
      return this.add(e, 'gt', t);
    }
    gte(e, t) {
      return this.add(e, 'gte', t);
    }
    lt(e, t) {
      return this.add(e, 'lt', t);
    }
    lte(e, t) {
      return this.add(e, 'lte', t);
    }
    in(e, t) {
      return this.add(e, 'in', t);
    }
    like(e, t) {
      return this.add(e, 'like', t);
    }
    ilike(e, t) {
      return this.add(e, 'ilike', t);
    }
    match(e, t) {
      return this.add(e, 'match', t);
    }
    imatch(e, t) {
      return this.add(e, 'imatch', t);
    }
    is(e, t) {
      return this.add(e, 'is', t);
    }
    isDistinct(e, t) {
      return this.add(e, 'isdistinct', t);
    }
    not(e, t, n) {
      return this.add(e, t, n, !0);
    }
    build() {
      return this.filters.join(',');
    }
    toString() {
      return this.build();
    }
  },
  REALTIME_POSTGRES_CHANGES_LISTEN_EVENT;
(function (e) {
  ((e.ALL = '*'), (e.INSERT = 'INSERT'), (e.UPDATE = 'UPDATE'), (e.DELETE = 'DELETE'));
})((REALTIME_POSTGRES_CHANGES_LISTEN_EVENT ||= {}));
var REALTIME_LISTEN_TYPES;
(function (e) {
  ((e.BROADCAST = 'broadcast'),
    (e.PRESENCE = 'presence'),
    (e.POSTGRES_CHANGES = 'postgres_changes'),
    (e.SYSTEM = 'system'));
})((REALTIME_LISTEN_TYPES ||= {}));
var REALTIME_SUBSCRIBE_STATES;
(function (e) {
  ((e.SUBSCRIBED = 'SUBSCRIBED'),
    (e.TIMED_OUT = 'TIMED_OUT'),
    (e.CLOSED = 'CLOSED'),
    (e.CHANNEL_ERROR = 'CHANNEL_ERROR'));
})((REALTIME_SUBSCRIBE_STATES ||= {}));
var RealtimeChannel = class e {
    get state() {
      return this.channelAdapter.state;
    }
    set state(e) {
      this.channelAdapter.state = e;
    }
    get joinedOnce() {
      return this.channelAdapter.joinedOnce;
    }
    get timeout() {
      return this.socket.timeout;
    }
    get joinPush() {
      return this.channelAdapter.joinPush;
    }
    get rejoinTimer() {
      return this.channelAdapter.rejoinTimer;
    }
    constructor(e, t = { config: {} }, n) {
      var r, i;
      if (
        ((this.topic = e),
        (this.params = t),
        (this.socket = n),
        (this.bindings = {}),
        (this.subTopic = e.replace(/^realtime:/i, '')),
        (this.params.config = Object.assign(
          {
            broadcast: {
              ack: !1,
              self: !1,
            },
            presence: {
              key: '',
              enabled: !1,
            },
            private: !1,
          },
          t.config,
        )),
        (this.channelAdapter = new ChannelAdapter(this.socket.socketAdapter, e, this.params)),
        (this.presence = new RealtimePresence(this)),
        this._onClose(() => {
          this.socket._remove(this);
        }),
        this._updateFilterTransform(),
        (this.broadcastEndpointURL = httpEndpointURL(this.socket.socketAdapter.endPointURL())),
        (this.private = this.params.config.private || !1),
        !this.private && this.params.config?.broadcast?.replay)
      )
        throw Error(
          `tried to use replay on public channel '${this.topic}'. It must be a private channel.`,
        );
    }
    subscribe(e, t = this.timeout) {
      var n, r, i;
      if ((this.socket.isConnected() || this.socket.connect(), this.channelAdapter.isClosed())) {
        let {
            config: { broadcast: n, presence: r, private: i },
          } = this.params,
          a = this.bindings.postgres_changes?.map((e) => e.filter) ?? [],
          o =
            (!!this.bindings[REALTIME_LISTEN_TYPES.PRESENCE] &&
              this.bindings[REALTIME_LISTEN_TYPES.PRESENCE].length > 0) ||
            this.params.config.presence?.enabled === !0,
          s = {},
          c = {
            broadcast: n,
            presence: Object.assign(Object.assign({}, r), { enabled: o }),
            postgres_changes: a,
            private: i,
          };
        (this.socket.accessTokenValue && (s.access_token = this.socket.accessTokenValue),
          this._onError((t) => {
            e?.(REALTIME_SUBSCRIBE_STATES.CHANNEL_ERROR, normalizeChannelError(t));
          }),
          this._onClose(() => e?.(REALTIME_SUBSCRIBE_STATES.CLOSED)),
          this.updateJoinPayload(Object.assign({ config: c }, s)),
          this._updateFilterMessage(),
          this.channelAdapter
            .subscribe(t)
            .receive('ok', async ({ postgres_changes: t }) => {
              if ((this.socket._isManualToken() || this.socket.setAuth(), t === void 0)) {
                e?.(REALTIME_SUBSCRIBE_STATES.SUBSCRIBED);
                return;
              }
              this._updatePostgresBindings(t, e);
            })
            .receive('error', (t) => {
              this.state = CHANNEL_STATES$1.errored;
              let n = Object.values(t).join(', ') || 'error';
              e?.(REALTIME_SUBSCRIBE_STATES.CHANNEL_ERROR, Error(n, { cause: t }));
            })
            .receive('timeout', () => {
              e?.(REALTIME_SUBSCRIBE_STATES.TIMED_OUT);
            }));
      }
      return this;
    }
    _updatePostgresBindings(t, n) {
      var r;
      let i = this.bindings.postgres_changes,
        a = i?.length ?? 0,
        o = [];
      for (let r = 0; r < a; r++) {
        let a = i[r],
          {
            filter: { event: s, schema: c, table: l, filter: u },
          } = a,
          d = t && t[r];
        if (
          d &&
          d.event === s &&
          e.isFilterValueEqual(d.schema, c) &&
          e.isFilterValueEqual(d.table, l) &&
          e.isFilterValueEqual(d.filter, u)
        )
          o.push(Object.assign(Object.assign({}, a), { id: d.id }));
        else {
          (this.unsubscribe(),
            (this.state = CHANNEL_STATES$1.errored),
            n?.(
              REALTIME_SUBSCRIBE_STATES.CHANNEL_ERROR,
              /* @__PURE__ */ Error(
                'mismatch between server and client bindings for postgres changes',
              ),
            ));
          return;
        }
      }
      ((this.bindings.postgres_changes = o),
        this.state != CHANNEL_STATES$1.errored && n && n(REALTIME_SUBSCRIBE_STATES.SUBSCRIBED));
    }
    presenceState() {
      return this.presence.state;
    }
    async track(e, t = {}) {
      return await this.send(
        {
          type: 'presence',
          event: 'track',
          payload: e,
        },
        t,
      );
    }
    async untrack(e = {}) {
      return await this.send(
        {
          type: 'presence',
          event: 'untrack',
        },
        e,
      );
    }
    on(e, t, n) {
      let r = this.channelAdapter.isJoined() || this.channelAdapter.isJoining(),
        i = e === REALTIME_LISTEN_TYPES.PRESENCE || e === REALTIME_LISTEN_TYPES.POSTGRES_CHANGES;
      if (r && i)
        throw (
          this.socket.log(
            'channel',
            `cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`,
          ),
          Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`)
        );
      return this._on(e, t, n);
    }
    async httpSend(e, t, n = {}) {
      var r;
      if (t == null)
        return Promise.reject(/* @__PURE__ */ Error('Payload is required for httpSend()'));
      let i = t instanceof ArrayBuffer || ArrayBuffer.isView(t),
        a = {
          apikey: this.socket.apiKey ? this.socket.apiKey : '',
          'Content-Type': i ? 'application/octet-stream' : 'application/json',
        };
      this.socket.accessTokenValue && (a.Authorization = `Bearer ${this.socket.accessTokenValue}`);
      let o = new URL(this.broadcastEndpointURL);
      ((o.pathname += `/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`),
        this.private && o.searchParams.set('private', 'true'));
      let s = {
          method: 'POST',
          headers: a,
          body: i ? t : JSON.stringify(t),
        },
        c = await this._fetchWithTimeout(o.toString(), s, n.timeout ?? this.timeout);
      if (c.status === 202) return { success: !0 };
      if (c.status === 404)
        return Promise.reject(
          /* @__PURE__ */ Error(
            'httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md',
          ),
        );
      let l = c.statusText;
      try {
        let e = await c.json();
        l = e.error || e.message || l;
      } catch {}
      return Promise.reject(Error(l));
    }
    async send(e, t = {}) {
      var n, r;
      if (!this.channelAdapter.canPush() && e.type === 'broadcast') {
        console.warn(
          'Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.',
        );
        let { event: n, payload: r } = e,
          i = {
            apikey: this.socket.apiKey ? this.socket.apiKey : '',
            'Content-Type': 'application/json',
          };
        this.socket.accessTokenValue &&
          (i.Authorization = `Bearer ${this.socket.accessTokenValue}`);
        let a = {
          method: 'POST',
          headers: i,
          body: JSON.stringify({
            messages: [
              {
                topic: this.subTopic,
                event: n,
                payload: r,
                private: this.private,
              },
            ],
          }),
        };
        try {
          let e = await this._fetchWithTimeout(
            this.broadcastEndpointURL,
            a,
            t.timeout ?? this.timeout,
          );
          return (await e.body?.cancel(), e.ok ? 'ok' : 'error');
        } catch (e) {
          return e instanceof Error && e.name === 'AbortError' ? 'timed out' : 'error';
        }
      }
      return new Promise((n) => {
        var r, i, a;
        let o = this.channelAdapter.push(e.type, e, t.timeout || this.timeout);
        (e.type === 'broadcast' && !this.params?.config?.broadcast?.ack && n('ok'),
          o.receive('ok', () => n('ok')),
          o.receive('error', () => n('error')),
          o.receive('timeout', () => n('timed out')));
      });
    }
    updateJoinPayload(e) {
      this.channelAdapter.updateJoinPayload(e);
    }
    async unsubscribe(e = this.timeout) {
      return new Promise((t) => {
        this.channelAdapter
          .unsubscribe(e)
          .receive('ok', () => t('ok'))
          .receive('timeout', () => t('timed out'))
          .receive('error', () => t('error'));
      });
    }
    teardown() {
      this.channelAdapter.teardown();
    }
    async _fetchWithTimeout(e, t, n) {
      let r = new AbortController(),
        i = setTimeout(() => r.abort(), n),
        a = await this.socket.fetch(e, Object.assign(Object.assign({}, t), { signal: r.signal }));
      return (clearTimeout(i), a);
    }
    _on(t, n, r) {
      var i;
      let a = t.toLocaleLowerCase(),
        o = n?.filter;
      if (
        ((o instanceof RealtimePostgresFilterBuilder ||
          (typeof o == 'object' && o && typeof o.build == 'function')) &&
          (n = Object.assign(Object.assign({}, n), { filter: o.build() })),
        a === REALTIME_LISTEN_TYPES.POSTGRES_CHANGES &&
          this.bindings[a]?.find((t) => e.isSamePostgresFilter(t.filter, n)))
      )
        return (
          this.socket.log(
            'error',
            `duplicate \`postgres_changes\` binding for ${this.topic} ignored`,
            n,
          ),
          this
        );
      let s = this.channelAdapter.on(t, r),
        c = {
          type: a,
          filter: n,
          callback: r,
          ref: s,
        };
      return (
        this.bindings[a] ? this.bindings[a].push(c) : (this.bindings[a] = [c]),
        this._updateFilterMessage(),
        this
      );
    }
    _onClose(e) {
      this.channelAdapter.onClose(e);
    }
    _onError(e) {
      this.channelAdapter.onError(e);
    }
    _updateFilterMessage() {
      this.channelAdapter.updateFilterBindings((e, t, n) => {
        var r, i, a, o, s, c, l;
        let u = e.event.toLocaleLowerCase();
        if (this._notThisChannelEvent(u, n)) return !1;
        let d = this.bindings[u]?.find((t) => t.ref === e.ref);
        if (!d) return !0;
        if (['broadcast', 'presence', 'postgres_changes'].includes(u)) {
          if ('id' in d) {
            let e = d.id,
              n = d.filter?.event;
            return (
              e &&
              t.ids?.includes(e) &&
              (n === '*' || n?.toLocaleLowerCase() === t.data?.type.toLocaleLowerCase())
            );
          }
          {
            let e = d?.filter?.event?.toLocaleLowerCase();
            return e === '*' || e === t?.event?.toLocaleLowerCase();
          }
        }
        return d.type.toLocaleLowerCase() === u;
      });
    }
    _notThisChannelEvent(e, t) {
      let { close: n, error: r, leave: i, join: a } = CHANNEL_EVENTS$1;
      return t && [n, r, i, a].includes(e) && t !== this.joinPush.ref;
    }
    _updateFilterTransform() {
      this.channelAdapter.updatePayloadTransform((e, t, n) => {
        if (typeof t == 'object' && 'ids' in t) {
          let e = t.data,
            { schema: n, table: r, commit_timestamp: i, type: a, errors: o } = e;
          return Object.assign(
            Object.assign(
              {},
              {
                schema: n,
                table: r,
                commit_timestamp: i,
                eventType: a,
                new: {},
                old: {},
                errors: o,
              },
            ),
            this._getPayloadRecords(e),
          );
        }
        return t;
      });
    }
    copyBindings(e) {
      if (this.joinedOnce) throw Error('cannot copy bindings into joined channel');
      for (let t in e.bindings) for (let n of e.bindings[t]) this._on(n.type, n.filter, n.callback);
    }
    static isFilterValueEqual(e, t) {
      return (e ?? void 0) === (t ?? void 0);
    }
    static isSamePostgresFilter(t, n) {
      var r, i, a, o;
      let s = t?.select?.join() ?? void 0,
        c = n?.select?.join() ?? void 0;
      return (
        t?.event === n?.event &&
        e.isFilterValueEqual(t?.schema, n?.schema) &&
        e.isFilterValueEqual(t?.table, n?.table) &&
        e.isFilterValueEqual(t?.filter, n?.filter) &&
        s === c
      );
    }
    _getPayloadRecords(e) {
      let t = {
        new: {},
        old: {},
      };
      return (
        (e.type === 'INSERT' || e.type === 'UPDATE') &&
          (t.new = convertChangeData(e.columns, e.record)),
        (e.type === 'UPDATE' || e.type === 'DELETE') &&
          (t.old = convertChangeData(e.columns, e.old_record)),
        t
      );
    }
  },
  SocketAdapter = class {
    constructor(e, t) {
      this.socket = new Socket(e, t);
    }
    get timeout() {
      return this.socket.timeout;
    }
    get endPoint() {
      return this.socket.endPoint;
    }
    get transport() {
      return this.socket.transport;
    }
    get heartbeatIntervalMs() {
      return this.socket.heartbeatIntervalMs;
    }
    get heartbeatCallback() {
      return this.socket.heartbeatCallback;
    }
    set heartbeatCallback(e) {
      this.socket.heartbeatCallback = e;
    }
    get heartbeatTimer() {
      return this.socket.heartbeatTimer;
    }
    get pendingHeartbeatRef() {
      return this.socket.pendingHeartbeatRef;
    }
    get reconnectTimer() {
      return this.socket.reconnectTimer;
    }
    get vsn() {
      return this.socket.vsn;
    }
    get encode() {
      return this.socket.encode;
    }
    get decode() {
      return this.socket.decode;
    }
    get reconnectAfterMs() {
      return this.socket.reconnectAfterMs;
    }
    get sendBuffer() {
      return this.socket.sendBuffer;
    }
    get stateChangeCallbacks() {
      return this.socket.stateChangeCallbacks;
    }
    connect() {
      this.socket.connect();
    }
    disconnect(e, t, n, r = 1e4) {
      return new Promise((i) => {
        (setTimeout(() => i('timeout'), r),
          this.socket.disconnect(
            () => {
              (e(), i('ok'));
            },
            t,
            n,
          ));
      });
    }
    push(e) {
      this.socket.push(e);
    }
    log(e, t, n) {
      this.socket.log(e, t, n);
    }
    makeRef() {
      return this.socket.makeRef();
    }
    onOpen(e) {
      this.socket.onOpen(e);
    }
    onClose(e) {
      this.socket.onClose(e);
    }
    onError(e) {
      this.socket.onError(e);
    }
    onMessage(e) {
      this.socket.onMessage(e);
    }
    isConnected() {
      return this.socket.isConnected();
    }
    isConnecting() {
      return this.socket.connectionState() == CONNECTION_STATE.connecting;
    }
    isDisconnecting() {
      return this.socket.connectionState() == CONNECTION_STATE.closing;
    }
    connectionState() {
      return this.socket.connectionState();
    }
    endPointURL() {
      return this.socket.endPointURL();
    }
    sendHeartbeat() {
      this.socket.sendHeartbeat();
    }
    getSocket() {
      return this.socket;
    }
  },
  CONNECTION_TIMEOUTS = {
    HEARTBEAT_INTERVAL: 25e3,
    RECONNECT_DELAY: 10,
    HEARTBEAT_TIMEOUT_FALLBACK: 100,
  },
  RECONNECT_INTERVALS = [1e3, 2e3, 5e3, 1e4],
  DEFAULT_RECONNECT_FALLBACK = 1e4;
function createMemorySessionStorage() {
  let e = /* @__PURE__ */ new Map();
  return {
    get length() {
      return e.size;
    },
    clear() {
      e.clear();
    },
    getItem(t) {
      return e.has(t) ? e.get(t) : null;
    },
    key(t) {
      var n;
      return Array.from(e.keys())[t] ?? null;
    },
    removeItem(t) {
      e.delete(t);
    },
    setItem(t, n) {
      e.set(t, String(n));
    },
  };
}
function resolveSessionStorage() {
  try {
    if (typeof globalThis < 'u' && globalThis.sessionStorage) return globalThis.sessionStorage;
  } catch {}
  return createMemorySessionStorage();
}
var WORKER_SCRIPT =
    '\n  addEventListener("message", (e) => {\n    if (e.data.event === "start") {\n      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);\n    }\n  });',
  RealtimeClient = class {
    get endPoint() {
      return this.socketAdapter.endPoint;
    }
    get timeout() {
      return this.socketAdapter.timeout;
    }
    get transport() {
      return this.socketAdapter.transport;
    }
    get heartbeatCallback() {
      return this.socketAdapter.heartbeatCallback;
    }
    get heartbeatIntervalMs() {
      return this.socketAdapter.heartbeatIntervalMs;
    }
    get heartbeatTimer() {
      return this.worker ? this._workerHeartbeatTimer : this.socketAdapter.heartbeatTimer;
    }
    get pendingHeartbeatRef() {
      return this.worker ? this._pendingWorkerHeartbeatRef : this.socketAdapter.pendingHeartbeatRef;
    }
    get reconnectTimer() {
      return this.socketAdapter.reconnectTimer;
    }
    get vsn() {
      return this.socketAdapter.vsn;
    }
    get encode() {
      return this.socketAdapter.encode;
    }
    get decode() {
      return this.socketAdapter.decode;
    }
    get reconnectAfterMs() {
      return this.socketAdapter.reconnectAfterMs;
    }
    get sendBuffer() {
      return this.socketAdapter.sendBuffer;
    }
    get stateChangeCallbacks() {
      return this.socketAdapter.stateChangeCallbacks;
    }
    constructor(e, t) {
      var n;
      if (
        ((this.channels = []),
        (this.accessTokenValue = null),
        (this.accessToken = null),
        (this.apiKey = null),
        (this.httpEndpoint = ''),
        (this.headers = {}),
        (this.params = {}),
        (this.ref = 0),
        (this.serializer = new Serializer()),
        (this._manuallySetToken = !1),
        (this._authPromise = null),
        (this._authGeneration = 0),
        (this._workerHeartbeatTimer = void 0),
        (this._pendingWorkerHeartbeatRef = null),
        (this._pendingDisconnectTimer = null),
        (this._disconnectOnEmptyChannelsAfterMs = 0),
        (this._resolveFetch = (e) => (e ? (...t) => e(...t) : (...e) => fetch(...e))),
        !t?.params?.apikey)
      )
        throw Error('API key is required to connect to Realtime');
      this.apiKey = t.params.apikey;
      let r = this._initializeOptions(t);
      ((this.socketAdapter = new SocketAdapter(e, r)),
        (this.httpEndpoint = httpEndpointURL(e)),
        (this.fetch = this._resolveFetch(t?.fetch)));
    }
    connect() {
      if (!(this.isConnecting() || this.isDisconnecting() || this.isConnected())) {
        (this.accessToken && !this._authPromise && this._setAuthSafely('connect'),
          this._setupConnectionHandlers());
        try {
          this.socketAdapter.connect();
        } catch (e) {
          let t = e.message;
          throw Error(`WebSocket not available: ${t}`);
        }
        this._handleNodeJsRaceCondition();
      }
    }
    endpointURL() {
      return this.socketAdapter.endPointURL();
    }
    async disconnect(e, t) {
      return (
        this._cancelPendingDisconnect(),
        this.isDisconnecting()
          ? 'ok'
          : await this.socketAdapter.disconnect(
              () => {
                (clearInterval(this._workerHeartbeatTimer), this._terminateWorker());
              },
              e,
              t,
            )
      );
    }
    getChannels() {
      return this.channels;
    }
    async removeChannel(e) {
      let t = await e.unsubscribe();
      return (t === 'ok' && e.teardown(), t);
    }
    async removeAllChannels() {
      let e = this.channels.map(async (e) => {
          let t = await e.unsubscribe();
          return (e.teardown(), t);
        }),
        t = await Promise.all(e);
      return (await this.disconnect(), t);
    }
    log(e, t, n) {
      this.socketAdapter.log(e, t, n);
    }
    connectionState() {
      return this.socketAdapter.connectionState() || CONNECTION_STATE.closed;
    }
    isConnected() {
      return this.socketAdapter.isConnected();
    }
    isConnecting() {
      return this.socketAdapter.isConnecting();
    }
    isDisconnecting() {
      return this.socketAdapter.isDisconnecting();
    }
    channel(e, t = { config: {} }) {
      let n = `realtime:${e}`,
        r = this.getChannels().find((e) => e.topic === n);
      if (r) return r;
      {
        let n = new RealtimeChannel(`realtime:${e}`, t, this);
        return (this._cancelPendingDisconnect(), this.channels.push(n), n);
      }
    }
    push(e) {
      this.socketAdapter.push(e);
    }
    async setAuth(e = null) {
      let t = ++this._authGeneration,
        n = this._performAuth(e, t);
      t === this._authGeneration && (this._authPromise = n);
      try {
        await n;
      } finally {
        this._authPromise === n && (this._authPromise = null);
      }
    }
    _isManualToken() {
      return this._manuallySetToken;
    }
    async sendHeartbeat() {
      this.socketAdapter.sendHeartbeat();
    }
    onHeartbeat(e) {
      this.socketAdapter.heartbeatCallback = this._wrapHeartbeatCallback(e);
    }
    _makeRef() {
      return this.socketAdapter.makeRef();
    }
    _remove(e) {
      ((this.channels = this.channels.filter((t) => t.topic !== e.topic)),
        this.channels.length === 0 &&
          (this.log('transport', 'no channels remaining, scheduling disconnect'),
          this._schedulePendingDisconnect()));
    }
    _schedulePendingDisconnect() {
      if ((this._cancelPendingDisconnect(), this._disconnectOnEmptyChannelsAfterMs === 0)) {
        (this.log('transport', 'disconnecting immediately - no channels'), this.disconnect());
        return;
      }
      ((this._pendingDisconnectTimer = setTimeout(() => {
        ((this._pendingDisconnectTimer = null),
          this.channels.length === 0 &&
            (this.log('transport', 'deferred disconnect fired - no channels, disconnecting'),
            this.disconnect()));
      }, this._disconnectOnEmptyChannelsAfterMs)),
        this.log(
          'transport',
          `deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`,
        ));
    }
    _cancelPendingDisconnect() {
      this._pendingDisconnectTimer !== null &&
        (this.log('transport', 'pending disconnect cancelled - channel activity detected'),
        clearTimeout(this._pendingDisconnectTimer),
        (this._pendingDisconnectTimer = null));
    }
    async _performAuth(e, t) {
      let n,
        r = !1;
      if (e) ((n = e), (r = !0));
      else if (this.accessToken)
        try {
          n = await this.accessToken();
        } catch (e) {
          (this.log('error', 'Error fetching access token from callback', e),
            (n = this.accessTokenValue));
        }
      else n = this.accessTokenValue;
      t === this._authGeneration &&
        (this.accessToken ? (this._manuallySetToken = !1) : r && (this._manuallySetToken = !0),
        this.accessTokenValue != n &&
          ((this.accessTokenValue = n),
          this.channels.forEach((e) => {
            let t = {
              access_token: n,
              version: DEFAULT_VERSION,
            };
            (e.updateJoinPayload(t),
              e.joinedOnce &&
                e.channelAdapter.isJoined() &&
                e.channelAdapter.push(CHANNEL_EVENTS$1.access_token, { access_token: n }));
          })));
    }
    async _waitForAuthIfNeeded() {
      this._authPromise && (await this._authPromise);
    }
    _setAuthSafely(e = 'general') {
      this._isManualToken() ||
        this.setAuth().catch((t) => {
          this.log('error', `Error setting auth in ${e}`, t);
        });
    }
    _setupConnectionHandlers() {
      (this.socketAdapter.onOpen(() => {
        ((
          this._authPromise ||
          (this.accessToken && !this.accessTokenValue ? this.setAuth() : Promise.resolve())
        ).catch((e) => {
          this.log('error', 'error waiting for auth on connect', e);
        }),
          this.worker && !this.workerRef && this._startWorkerHeartbeat());
      }),
        this.socketAdapter.onClose(() => {
          this.worker && this.workerRef && this._terminateWorker();
        }),
        this.socketAdapter.onMessage((e) => {
          e.ref &&
            e.ref === this._pendingWorkerHeartbeatRef &&
            (this._pendingWorkerHeartbeatRef = null);
        }));
    }
    _handleNodeJsRaceCondition() {
      this.socketAdapter.isConnected() && this.socketAdapter.getSocket().onConnOpen();
    }
    _wrapHeartbeatCallback(e) {
      return (t, n) => {
        t !== 'disconnected' && (t == 'sent' && this._setAuthSafely(), e && e(t, n));
      };
    }
    _startWorkerHeartbeat() {
      this.workerUrl
        ? this.log('worker', `starting worker for from ${this.workerUrl}`)
        : this.log('worker', 'starting default worker');
      let e = this._workerObjectUrl(this.workerUrl);
      ((this.workerRef = new Worker(e)),
        (this.workerRef.onerror = (e) => {
          (this.log('worker', 'worker error', e.message),
            this._terminateWorker(),
            this.disconnect());
        }),
        (this.workerRef.onmessage = (e) => {
          e.data.event === 'keepAlive' && this.sendHeartbeat();
        }),
        this.workerRef.postMessage({
          event: 'start',
          interval: this.heartbeatIntervalMs,
        }));
    }
    _terminateWorker() {
      this.workerRef &&=
        (this.log('worker', 'terminating worker'), this.workerRef.terminate(), void 0);
    }
    _workerObjectUrl(e) {
      let t;
      if (e) t = e;
      else {
        let e = new Blob([WORKER_SCRIPT], { type: 'application/javascript' });
        t = URL.createObjectURL(e);
      }
      return t;
    }
    _initializeOptions(e) {
      var t, n, r, i, a, o, s, c, l, u, d, f;
      ((this.worker = e?.worker ?? !1), (this.accessToken = e?.accessToken ?? null));
      let p = {};
      ((p.timeout = e?.timeout ?? DEFAULT_TIMEOUT$1),
        (p.heartbeatIntervalMs = e?.heartbeatIntervalMs ?? CONNECTION_TIMEOUTS.HEARTBEAT_INTERVAL),
        (this._disconnectOnEmptyChannelsAfterMs =
          e?.disconnectOnEmptyChannelsAfterMs ??
          2 * (e?.heartbeatIntervalMs ?? CONNECTION_TIMEOUTS.HEARTBEAT_INTERVAL)),
        (p.transport = e?.transport ?? WebSocketFactory.getWebSocketConstructor()),
        (p.params = e?.params),
        (p.logger = e?.logger),
        (p.heartbeatCallback = this._wrapHeartbeatCallback(e?.heartbeatCallback)),
        (p.sessionStorage = e?.sessionStorage ?? resolveSessionStorage()),
        (p.reconnectAfterMs =
          e?.reconnectAfterMs ??
          ((e) => RECONNECT_INTERVALS[e - 1] || DEFAULT_RECONNECT_FALLBACK)));
      let h,
        g,
        v = e?.vsn ?? DEFAULT_VSN$1;
      switch (v) {
        case VSN_1_0_0:
          ((h = (e, t) => t(JSON.stringify(e))), (g = (e, t) => t(JSON.parse(e))));
          break;
        case VSN_2_0_0:
          ((h = this.serializer.encode.bind(this.serializer)),
            (g = this.serializer.decode.bind(this.serializer)));
          break;
        default:
          throw Error(`Unsupported serializer version: ${p.vsn}`);
      }
      if (
        ((p.vsn = v),
        (p.encode = e?.encode ?? h),
        (p.decode = e?.decode ?? g),
        (p.beforeReconnect = this._reconnectAuth.bind(this)),
        (e?.logLevel || e?.log_level) &&
          ((this.logLevel = e.logLevel || e.log_level),
          (p.params = Object.assign(Object.assign({}, p.params), { log_level: this.logLevel }))),
        this.worker)
      ) {
        if (typeof window < 'u' && !window.Worker) throw Error('Web Worker is not supported');
        ((this.workerUrl = e?.workerUrl), (p.autoSendHeartbeat = !this.worker));
      }
      return p;
    }
    async _reconnectAuth() {
      (await this._waitForAuthIfNeeded(), this.isConnected() || this.connect());
    }
  },
  IcebergError = class extends Error {
    constructor(e, t) {
      (super(e),
        (this.name = 'IcebergError'),
        (this.status = t.status),
        (this.icebergType = t.icebergType),
        (this.icebergCode = t.icebergCode),
        (this.details = t.details),
        (this.isCommitStateUnknown =
          t.icebergType === 'CommitStateUnknownException' ||
          ([500, 502, 504].includes(t.status) && t.icebergType?.includes('CommitState') === !0)));
    }
    isNotFound() {
      return this.status === 404;
    }
    isConflict() {
      return this.status === 409;
    }
    isAuthenticationTimeout() {
      return this.status === 419;
    }
  };
function buildUrl(e, t, n) {
  let r = new URL(t, e);
  if (n) for (let [e, t] of Object.entries(n)) t !== void 0 && r.searchParams.set(e, t);
  return r.toString();
}
async function buildAuthHeaders(e) {
  return !e || e.type === 'none'
    ? {}
    : e.type === 'bearer'
      ? { Authorization: `Bearer ${e.token}` }
      : e.type === 'header'
        ? { [e.name]: e.value }
        : e.type === 'custom'
          ? await e.getHeaders()
          : {};
}
function createFetchClient(e) {
  let t = e.fetchImpl ?? globalThis.fetch;
  return {
    async request({ method: n, path: r, query: i, body: a, headers: o }) {
      let s = buildUrl(e.baseUrl, r, i),
        c = await buildAuthHeaders(e.auth),
        l = await t(s, {
          method: n,
          headers: {
            ...(a ? { 'Content-Type': 'application/json' } : {}),
            ...c,
            ...o,
          },
          body: a ? JSON.stringify(a) : void 0,
        }),
        u = await l.text(),
        d = (l.headers.get('content-type') || '').includes('application/json'),
        f = d && u ? JSON.parse(u) : u;
      if (!l.ok) {
        let e = d ? f : void 0,
          t = e?.error;
        throw new IcebergError(t?.message ?? `Request failed with status ${l.status}`, {
          status: l.status,
          icebergType: t?.type,
          icebergCode: t?.code,
          details: e,
        });
      }
      return {
        status: l.status,
        headers: l.headers,
        data: f,
      };
    },
  };
}
function namespaceToPath(e) {
  return e.join('');
}
var NamespaceOperations = class {
  constructor(e, t = '') {
    ((this.client = e), (this.prefix = t));
  }
  async listNamespaces(e) {
    let t = e ? { parent: namespaceToPath(e.namespace) } : void 0;
    return (
      await this.client.request({
        method: 'GET',
        path: `${this.prefix}/namespaces`,
        query: t,
      })
    ).data.namespaces.map((e) => ({ namespace: e }));
  }
  async createNamespace(e, t) {
    let n = {
      namespace: e.namespace,
      properties: t?.properties,
    };
    return (
      await this.client.request({
        method: 'POST',
        path: `${this.prefix}/namespaces`,
        body: n,
      })
    ).data;
  }
  async dropNamespace(e) {
    await this.client.request({
      method: 'DELETE',
      path: `${this.prefix}/namespaces/${namespaceToPath(e.namespace)}`,
    });
  }
  async loadNamespaceMetadata(e) {
    return {
      properties: (
        await this.client.request({
          method: 'GET',
          path: `${this.prefix}/namespaces/${namespaceToPath(e.namespace)}`,
        })
      ).data.properties,
    };
  }
  async namespaceExists(e) {
    try {
      return (
        await this.client.request({
          method: 'HEAD',
          path: `${this.prefix}/namespaces/${namespaceToPath(e.namespace)}`,
        }),
        !0
      );
    } catch (e) {
      if (e instanceof IcebergError && e.status === 404) return !1;
      throw e;
    }
  }
  async createNamespaceIfNotExists(e, t) {
    try {
      return await this.createNamespace(e, t);
    } catch (e) {
      if (e instanceof IcebergError && e.status === 409) return;
      throw e;
    }
  }
};
function namespaceToPath2(e) {
  return e.join('');
}
var TableOperations = class {
    constructor(e, t = '', n) {
      ((this.client = e), (this.prefix = t), (this.accessDelegation = n));
    }
    async listTables(e) {
      return (
        await this.client.request({
          method: 'GET',
          path: `${this.prefix}/namespaces/${namespaceToPath2(e.namespace)}/tables`,
        })
      ).data.identifiers;
    }
    async createTable(e, t) {
      let n = {};
      return (
        this.accessDelegation && (n['X-Iceberg-Access-Delegation'] = this.accessDelegation),
        (
          await this.client.request({
            method: 'POST',
            path: `${this.prefix}/namespaces/${namespaceToPath2(e.namespace)}/tables`,
            body: t,
            headers: n,
          })
        ).data.metadata
      );
    }
    async updateTable(e, t) {
      let n = await this.client.request({
        method: 'POST',
        path: `${this.prefix}/namespaces/${namespaceToPath2(e.namespace)}/tables/${e.name}`,
        body: t,
      });
      return {
        'metadata-location': n.data['metadata-location'],
        metadata: n.data.metadata,
      };
    }
    async dropTable(e, t) {
      await this.client.request({
        method: 'DELETE',
        path: `${this.prefix}/namespaces/${namespaceToPath2(e.namespace)}/tables/${e.name}`,
        query: { purgeRequested: String(t?.purge ?? !1) },
      });
    }
    async loadTable(e) {
      let t = {};
      return (
        this.accessDelegation && (t['X-Iceberg-Access-Delegation'] = this.accessDelegation),
        (
          await this.client.request({
            method: 'GET',
            path: `${this.prefix}/namespaces/${namespaceToPath2(e.namespace)}/tables/${e.name}`,
            headers: t,
          })
        ).data.metadata
      );
    }
    async tableExists(e) {
      let t = {};
      this.accessDelegation && (t['X-Iceberg-Access-Delegation'] = this.accessDelegation);
      try {
        return (
          await this.client.request({
            method: 'HEAD',
            path: `${this.prefix}/namespaces/${namespaceToPath2(e.namespace)}/tables/${e.name}`,
            headers: t,
          }),
          !0
        );
      } catch (e) {
        if (e instanceof IcebergError && e.status === 404) return !1;
        throw e;
      }
    }
    async createTableIfNotExists(e, t) {
      try {
        return await this.createTable(e, t);
      } catch (n) {
        if (n instanceof IcebergError && n.status === 409)
          return await this.loadTable({
            namespace: e.namespace,
            name: t.name,
          });
        throw n;
      }
    }
  },
  IcebergRestCatalog = class {
    constructor(e) {
      let t = 'v1';
      e.catalogName && (t += `/${e.catalogName}`);
      let n = e.baseUrl.endsWith('/') ? e.baseUrl : `${e.baseUrl}/`;
      ((this.client = createFetchClient({
        baseUrl: n,
        auth: e.auth,
        fetchImpl: e.fetch,
      })),
        (this.accessDelegation = e.accessDelegation?.join(',')),
        (this.namespaceOps = new NamespaceOperations(this.client, t)),
        (this.tableOps = new TableOperations(this.client, t, this.accessDelegation)));
    }
    async listNamespaces(e) {
      return this.namespaceOps.listNamespaces(e);
    }
    async createNamespace(e, t) {
      return this.namespaceOps.createNamespace(e, t);
    }
    async dropNamespace(e) {
      await this.namespaceOps.dropNamespace(e);
    }
    async loadNamespaceMetadata(e) {
      return this.namespaceOps.loadNamespaceMetadata(e);
    }
    async listTables(e) {
      return this.tableOps.listTables(e);
    }
    async createTable(e, t) {
      return this.tableOps.createTable(e, t);
    }
    async updateTable(e, t) {
      return this.tableOps.updateTable(e, t);
    }
    async dropTable(e, t) {
      await this.tableOps.dropTable(e, t);
    }
    async loadTable(e) {
      return this.tableOps.loadTable(e);
    }
    async namespaceExists(e) {
      return this.namespaceOps.namespaceExists(e);
    }
    async tableExists(e) {
      return this.tableOps.tableExists(e);
    }
    async createNamespaceIfNotExists(e, t) {
      return this.namespaceOps.createNamespaceIfNotExists(e, t);
    }
    async createTableIfNotExists(e, t) {
      return this.tableOps.createTableIfNotExists(e, t);
    }
  };
//#endregion
//#region node_modules/@supabase/storage-js/dist/index.mjs
function _typeof$1(e) {
  '@babel/helpers - typeof';
  return (
    (_typeof$1 =
      typeof Symbol == 'function' && typeof Symbol.iterator == 'symbol'
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == 'function' &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? 'symbol'
              : typeof e;
          }),
    _typeof$1(e)
  );
}
function toPrimitive$1(e, t) {
  if (_typeof$1(e) != 'object' || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || 'default');
    if (_typeof$1(r) != 'object') return r;
    throw TypeError('@@toPrimitive must return a primitive value.');
  }
  return (t === 'string' ? String : Number)(e);
}
function toPropertyKey$1(e) {
  var t = toPrimitive$1(e, 'string');
  return _typeof$1(t) == 'symbol' ? t : t + '';
}
function _defineProperty$1(e, t, n) {
  return (
    (t = toPropertyKey$1(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function ownKeys$1(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function _objectSpread2$1(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ownKeys$1(Object(n), !0).forEach(function (t) {
          _defineProperty$1(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ownKeys$1(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
var StorageError = class extends Error {
  constructor(e, t = 'storage', n, r) {
    (super(e),
      (this.__isStorageError = !0),
      (this.namespace = t),
      (this.name = t === 'vectors' ? 'StorageVectorsError' : 'StorageError'),
      (this.status = n),
      (this.statusCode = r));
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      status: this.status,
      statusCode: this.statusCode,
    };
  }
};
function isStorageError(e) {
  return typeof e == 'object' && !!e && '__isStorageError' in e;
}
var StorageApiError = class extends StorageError {
    constructor(e, t, n, r = 'storage', i) {
      (super(e, r, t, n),
        (this.name = r === 'vectors' ? 'StorageVectorsApiError' : 'StorageApiError'),
        (this.status = t),
        (this.statusCode = n),
        (this.code = i));
    }
    toJSON() {
      return _objectSpread2$1(_objectSpread2$1({}, super.toJSON()), {}, { code: this.code });
    }
  },
  StorageUnknownError = class extends StorageError {
    constructor(e, t, n = 'storage') {
      (super(e, n),
        (this.name = n === 'vectors' ? 'StorageVectorsUnknownError' : 'StorageUnknownError'),
        (this.originalError = t));
    }
  };
function setHeader(e, t, n) {
  let r = _objectSpread2$1({}, e),
    i = t.toLowerCase();
  for (let e of Object.keys(r)) e.toLowerCase() === i && delete r[e];
  return ((r[i] = n), r);
}
function normalizeHeaders(e) {
  let t = {};
  for (let [n, r] of Object.entries(e)) t[n.toLowerCase()] = r;
  return t;
}
var resolveFetch$2 = (e) => (e ? (...t) => e(...t) : (...e) => fetch(...e)),
  isPlainObject = (e) => {
    if (typeof e != 'object' || !e) return !1;
    let t = Object.getPrototypeOf(e);
    return (
      (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) &&
      !(Symbol.toStringTag in e) &&
      !(Symbol.iterator in e)
    );
  },
  recursiveToCamel = (e) => {
    if (Array.isArray(e)) return e.map((e) => recursiveToCamel(e));
    if (typeof e == 'function' || e !== Object(e)) return e;
    let t = {};
    return (
      Object.entries(e).forEach(([e, n]) => {
        let r = e.replace(/([-_][a-z])/gi, (e) => e.toUpperCase().replace(/[-_]/g, ''));
        t[r] = recursiveToCamel(n);
      }),
      t
    );
  },
  isValidBucketName = (e) =>
    !e ||
    typeof e != 'string' ||
    e.length === 0 ||
    e.length > 100 ||
    e.trim() !== e ||
    e.includes('/') ||
    e.includes('\\')
      ? !1
      : /^[\w!.\*'() &$@=;:+,?-]+$/.test(e),
  encodeStoragePath = (e) => e.split('/').map(encodeURIComponent).join('/'),
  _getErrorMessage$1 = (e) => {
    if (typeof e == 'object' && e) {
      let t = e;
      if (typeof t.msg == 'string') return t.msg;
      if (typeof t.message == 'string') return t.message;
      if (typeof t.error_description == 'string') return t.error_description;
      if (typeof t.error == 'string') return t.error;
      if (typeof t.error == 'object' && t.error !== null) {
        let e = t.error;
        if (typeof e.message == 'string') return e.message;
      }
    }
    return JSON.stringify(e);
  },
  handleError$1 = async (e, t, n, r) => {
    if (typeof e == 'object' && e && 'json' in e && typeof e.json == 'function') {
      let n = e,
        i = parseInt(String(n.status), 10);
      (Number.isFinite(i) || (i = 500),
        n
          .json()
          .then((e) => {
            let n = e?.statusCode || e?.code || i + '';
            t(new StorageApiError(_getErrorMessage$1(e), i, n, r, e?.code));
          })
          .catch(() => {
            let e = i + '';
            t(new StorageApiError(n.statusText || `HTTP ${i} error`, i, e, r));
          }));
    } else t(new StorageUnknownError(_getErrorMessage$1(e), e, r));
  },
  _getRequestParams$1 = (e, t, n, r) => {
    let i = {
      method: e,
      headers: t?.headers || {},
    };
    if (e === 'GET' || e === 'HEAD' || !r) return _objectSpread2$1(_objectSpread2$1({}, i), n);
    if (isPlainObject(r)) {
      var a;
      let e = t?.headers || {},
        n;
      for (let [t, r] of Object.entries(e)) t.toLowerCase() === 'content-type' && (n = r);
      ((i.headers = setHeader(e, 'Content-Type', n ?? 'application/json')),
        (i.body = JSON.stringify(r)));
    } else i.body = r;
    return (t?.duplex && (i.duplex = t.duplex), _objectSpread2$1(_objectSpread2$1({}, i), n));
  };
async function _handleRequest$1(e, t, n, r, i, a, o) {
  return new Promise((s, c) => {
    e(n, _getRequestParams$1(t, r, i, a))
      .then((e) => {
        if (!e.ok) throw e;
        if (r?.noResolveJson) return e;
        if (o === 'vectors') {
          let t = e.headers.get('content-type');
          if (
            e.headers.get('content-length') === '0' ||
            e.status === 204 ||
            !t ||
            !t.includes('application/json')
          )
            return {};
        }
        return e.json();
      })
      .then((e) => s(e))
      .catch((e) => handleError$1(e, c, r, o));
  });
}
function createFetchApi(e = 'storage') {
  return {
    get: async (t, n, r, i) => _handleRequest$1(t, 'GET', n, r, i, void 0, e),
    post: async (t, n, r, i, a) => _handleRequest$1(t, 'POST', n, i, a, r, e),
    put: async (t, n, r, i, a) => _handleRequest$1(t, 'PUT', n, i, a, r, e),
    head: async (t, n, r, i) =>
      _handleRequest$1(
        t,
        'HEAD',
        n,
        _objectSpread2$1(_objectSpread2$1({}, r), {}, { noResolveJson: !0 }),
        i,
        void 0,
        e,
      ),
    remove: async (t, n, r, i, a) => _handleRequest$1(t, 'DELETE', n, i, a, r, e),
  };
}
var { get, post, put, head, remove } = createFetchApi('storage'),
  vectorsApi = createFetchApi('vectors'),
  BaseApiClient = class {
    constructor(e, t = {}, n, r = 'storage') {
      ((this.shouldThrowOnError = !1),
        (this.url = e),
        (this.headers = normalizeHeaders(t)),
        (this.fetch = resolveFetch$2(n)),
        (this.namespace = r));
    }
    throwOnError() {
      return ((this.shouldThrowOnError = !0), this);
    }
    setHeader(e, t) {
      return ((this.headers = setHeader(this.headers, e, t)), this);
    }
    async handleOperation(e) {
      var t = this;
      try {
        return {
          data: await e(),
          error: null,
        };
      } catch (e) {
        if (t.shouldThrowOnError) throw e;
        if (isStorageError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
  },
  _Symbol$toStringTag$1 = Symbol.toStringTag,
  StreamDownloadBuilder = class {
    constructor(e, t) {
      ((this.downloadFn = e),
        (this.shouldThrowOnError = t),
        (this[_Symbol$toStringTag$1] = 'StreamDownloadBuilder'),
        (this.promise = null));
    }
    then(e, t) {
      return this.getPromise().then(e, t);
    }
    catch(e) {
      return this.getPromise().catch(e);
    }
    finally(e) {
      return this.getPromise().finally(e);
    }
    getPromise() {
      return ((this.promise ||= this.execute()), this.promise);
    }
    async execute() {
      var e = this;
      try {
        return {
          data: (await e.downloadFn()).body,
          error: null,
        };
      } catch (t) {
        if (e.shouldThrowOnError) throw t;
        if (isStorageError(t))
          return {
            data: null,
            error: t,
          };
        throw t;
      }
    }
  },
  _Symbol$toStringTag = Symbol.toStringTag,
  BlobDownloadBuilder = class {
    constructor(e, t) {
      ((this.downloadFn = e),
        (this.shouldThrowOnError = t),
        (this[_Symbol$toStringTag] = 'BlobDownloadBuilder'),
        (this.promise = null));
    }
    asStream() {
      return new StreamDownloadBuilder(this.downloadFn, this.shouldThrowOnError);
    }
    then(e, t) {
      return this.getPromise().then(e, t);
    }
    catch(e) {
      return this.getPromise().catch(e);
    }
    finally(e) {
      return this.getPromise().finally(e);
    }
    getPromise() {
      return ((this.promise ||= this.execute()), this.promise);
    }
    async execute() {
      var e = this;
      try {
        return {
          data: await (await e.downloadFn()).blob(),
          error: null,
        };
      } catch (t) {
        if (e.shouldThrowOnError) throw t;
        if (isStorageError(t))
          return {
            data: null,
            error: t,
          };
        throw t;
      }
    }
  },
  DEFAULT_SEARCH_OPTIONS = {
    limit: 100,
    offset: 0,
    sortBy: {
      column: 'name',
      order: 'asc',
    },
  },
  DEFAULT_FILE_OPTIONS = {
    cacheControl: '3600',
    contentType: 'text/plain;charset=UTF-8',
    upsert: !1,
  },
  StorageFileApi = class extends BaseApiClient {
    constructor(e, t = {}, n, r) {
      (super(e, t, r, 'storage'), (this.bucketId = n));
    }
    async uploadOrUpdate(e, t, n, r) {
      var i = this;
      return i.handleOperation(async () => {
        let a,
          o = _objectSpread2$1(_objectSpread2$1({}, DEFAULT_FILE_OPTIONS), r),
          s = _objectSpread2$1(
            _objectSpread2$1({}, i.headers),
            e === 'POST' && { 'x-upsert': String(o.upsert) },
          ),
          c = o.metadata;
        if (
          (typeof Blob < 'u' && n instanceof Blob
            ? ((a = new FormData()),
              a.append('cacheControl', o.cacheControl),
              c && a.append('metadata', i.encodeMetadata(c)),
              a.append('', n))
            : typeof FormData < 'u' && n instanceof FormData
              ? ((a = n),
                a.has('cacheControl') || a.append('cacheControl', o.cacheControl),
                c && !a.has('metadata') && a.append('metadata', i.encodeMetadata(c)))
              : ((a = n),
                (s['cache-control'] = `max-age=${o.cacheControl}`),
                (s['content-type'] = o.contentType),
                c && (s['x-metadata'] = i.toBase64(i.encodeMetadata(c))),
                ((typeof ReadableStream < 'u' && a instanceof ReadableStream) ||
                  (a && typeof a == 'object' && 'pipe' in a && typeof a.pipe == 'function')) &&
                  !o.duplex &&
                  (o.duplex = 'half')),
          r?.headers)
        )
          for (let [e, t] of Object.entries(r.headers)) s = setHeader(s, e, t);
        let l = i._removeEmptyFolders(t),
          u = i._getFinalPath(l),
          d = await (e == 'PUT' ? put : post)(
            i.fetch,
            `${i.url}/object/${u}`,
            a,
            _objectSpread2$1({ headers: s }, o?.duplex ? { duplex: o.duplex } : {}),
          );
        return {
          path: l,
          id: d.Id,
          fullPath: d.Key,
        };
      });
    }
    async upload(e, t, n) {
      return this.uploadOrUpdate('POST', e, t, n);
    }
    async uploadToSignedUrl(e, t, n, r) {
      var i = this;
      let a = i._removeEmptyFolders(e),
        o = i._getFinalPath(a),
        s = new URL(i.url + `/object/upload/sign/${o}`);
      return (
        s.searchParams.set('token', t),
        i.handleOperation(async () => {
          let e,
            t = _objectSpread2$1(_objectSpread2$1({}, DEFAULT_FILE_OPTIONS), r),
            o = _objectSpread2$1(_objectSpread2$1({}, i.headers), { 'x-upsert': String(t.upsert) }),
            c = t.metadata;
          if (
            (typeof Blob < 'u' && n instanceof Blob
              ? ((e = new FormData()),
                e.append('cacheControl', t.cacheControl),
                c && e.append('metadata', i.encodeMetadata(c)),
                e.append('', n))
              : typeof FormData < 'u' && n instanceof FormData
                ? ((e = n),
                  e.has('cacheControl') || e.append('cacheControl', t.cacheControl),
                  c && !e.has('metadata') && e.append('metadata', i.encodeMetadata(c)))
                : ((e = n),
                  (o['cache-control'] = `max-age=${t.cacheControl}`),
                  (o['content-type'] = t.contentType),
                  c && (o['x-metadata'] = i.toBase64(i.encodeMetadata(c))),
                  ((typeof ReadableStream < 'u' && e instanceof ReadableStream) ||
                    (e && typeof e == 'object' && 'pipe' in e && typeof e.pipe == 'function')) &&
                    !t.duplex &&
                    (t.duplex = 'half')),
            r?.headers)
          )
            for (let [e, t] of Object.entries(r.headers)) o = setHeader(o, e, t);
          return {
            path: a,
            fullPath: (
              await put(
                i.fetch,
                s.toString(),
                e,
                _objectSpread2$1({ headers: o }, t?.duplex ? { duplex: t.duplex } : {}),
              )
            ).Key,
          };
        })
      );
    }
    async createSignedUploadUrl(e, t) {
      var n = this;
      return n.handleOperation(async () => {
        let r = n._getFinalPath(e),
          i = _objectSpread2$1({}, n.headers);
        t?.upsert && (i['x-upsert'] = 'true');
        let a = await post(n.fetch, `${n.url}/object/upload/sign/${r}`, {}, { headers: i }),
          o = new URL(n.url + a.url),
          s = o.searchParams.get('token');
        if (!s) throw new StorageError('No token returned by API');
        return {
          signedUrl: o.toString(),
          path: e,
          token: s,
        };
      });
    }
    async update(e, t, n) {
      return this.uploadOrUpdate('PUT', e, t, n);
    }
    async move(e, t, n) {
      var r = this;
      return r.handleOperation(
        async () =>
          await post(
            r.fetch,
            `${r.url}/object/move`,
            {
              bucketId: r.bucketId,
              sourceKey: e,
              destinationKey: t,
              destinationBucket: n?.destinationBucket,
            },
            { headers: r.headers },
          ),
      );
    }
    async copy(e, t, n) {
      var r = this;
      return r.handleOperation(async () => ({
        path: (
          await post(
            r.fetch,
            `${r.url}/object/copy`,
            {
              bucketId: r.bucketId,
              sourceKey: e,
              destinationKey: t,
              destinationBucket: n?.destinationBucket,
            },
            { headers: r.headers },
          )
        ).Key,
      }));
    }
    async createSignedUrl(e, t, n) {
      var r = this;
      return r.handleOperation(async () => {
        let i = r._getFinalPath(e),
          a =
            typeof n?.transform == 'object' &&
            n.transform !== null &&
            Object.keys(n.transform).length > 0,
          o = await post(
            r.fetch,
            `${r.url}/object/sign/${i}`,
            _objectSpread2$1({ expiresIn: t }, a ? { transform: n.transform } : {}),
            { headers: r.headers },
          ),
          s = new URLSearchParams();
        (n?.download && s.set('download', n.download === !0 ? '' : n.download),
          n?.cacheNonce != null && s.set('cacheNonce', String(n.cacheNonce)));
        let c = s.toString();
        return { signedUrl: encodeURI(`${r.url}${o.signedURL}${c ? `&${c}` : ''}`) };
      });
    }
    async createSignedUrls(e, t, n) {
      var r = this;
      return r.handleOperation(async () => {
        let i = await post(
            r.fetch,
            `${r.url}/object/sign/${r.bucketId}`,
            {
              expiresIn: t,
              paths: e,
            },
            { headers: r.headers },
          ),
          a = new URLSearchParams();
        (n?.download && a.set('download', n.download === !0 ? '' : n.download),
          n?.cacheNonce != null && a.set('cacheNonce', String(n.cacheNonce)));
        let o = a.toString();
        return i.map((e) =>
          _objectSpread2$1(
            _objectSpread2$1({}, e),
            {},
            {
              signedUrl: e.signedURL
                ? encodeURI(`${r.url}${e.signedURL}${o ? `&${o}` : ''}`)
                : null,
            },
          ),
        );
      });
    }
    download(e, t, n) {
      let r =
          typeof t?.transform == 'object' &&
          t.transform !== null &&
          Object.keys(t.transform).length > 0
            ? 'render/image/authenticated'
            : 'object',
        i = new URLSearchParams();
      (t?.transform && this.applyTransformOptsToQuery(i, t.transform),
        t?.cacheNonce != null && i.set('cacheNonce', String(t.cacheNonce)));
      let a = i.toString(),
        o = this._getFinalPath(e);
      return new BlobDownloadBuilder(
        () =>
          get(
            this.fetch,
            `${this.url}/${r}/${o}${a ? `?${a}` : ''}`,
            {
              headers: this.headers,
              noResolveJson: !0,
            },
            n,
          ),
        this.shouldThrowOnError,
      );
    }
    async info(e) {
      var t = this;
      let n = t._getFinalPath(e);
      return t.handleOperation(async () =>
        recursiveToCamel(await get(t.fetch, `${t.url}/object/info/${n}`, { headers: t.headers })),
      );
    }
    async exists(e) {
      var t = this;
      let n = t._getFinalPath(e);
      try {
        return (
          await head(t.fetch, `${t.url}/object/${n}`, { headers: t.headers }),
          {
            data: !0,
            error: null,
          }
        );
      } catch (e) {
        if (t.shouldThrowOnError) throw e;
        if (isStorageError(e)) {
          var r;
          let t =
            e instanceof StorageApiError
              ? e.status
              : e instanceof StorageUnknownError
                ? e.originalError?.status
                : void 0;
          if (t !== void 0 && [400, 404].includes(t))
            return {
              data: !1,
              error: e,
            };
        }
        throw e;
      }
    }
    getPublicUrl(e, t) {
      let n = this._getFinalPath(e),
        r = new URLSearchParams();
      (t?.download && r.set('download', t.download === !0 ? '' : t.download),
        t?.transform && this.applyTransformOptsToQuery(r, t.transform),
        t?.cacheNonce != null && r.set('cacheNonce', String(t.cacheNonce)));
      let i = r.toString(),
        a =
          typeof t?.transform == 'object' &&
          t.transform !== null &&
          Object.keys(t.transform).length > 0
            ? 'render/image'
            : 'object';
      return {
        data: { publicUrl: encodeURI(`${this.url}/${a}/public/${n}`) + (i ? `?${i}` : '') },
      };
    }
    async remove(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await remove(
            t.fetch,
            `${t.url}/object/${t.bucketId}`,
            { prefixes: e },
            { headers: t.headers },
          ),
      );
    }
    async purgeCache(e, t, n) {
      var r = this;
      return r.handleOperation(async () => {
        let i = encodeStoragePath(r._getFinalPath(e)),
          a = new URLSearchParams();
        t?.transformations && a.set('transformations', 'true');
        let o = a.toString();
        return await remove(
          r.fetch,
          `${r.url}/cdn/${i}${o ? `?${o}` : ''}`,
          {},
          { headers: r.headers },
          n,
        );
      });
    }
    async list(e, t, n) {
      var r = this;
      return r.handleOperation(async () => {
        let i = t?.sortBy
            ? _objectSpread2$1(_objectSpread2$1({}, DEFAULT_SEARCH_OPTIONS.sortBy), t.sortBy)
            : DEFAULT_SEARCH_OPTIONS.sortBy,
          a = _objectSpread2$1(
            _objectSpread2$1(_objectSpread2$1({}, DEFAULT_SEARCH_OPTIONS), t),
            {},
            {
              sortBy: i,
              prefix: e || '',
            },
          );
        return await post(
          r.fetch,
          `${r.url}/object/list/${r.bucketId}`,
          a,
          { headers: r.headers },
          n,
        );
      });
    }
    async listV2(e, t) {
      var n = this;
      return n.handleOperation(async () => {
        let r = _objectSpread2$1({}, e);
        return await post(
          n.fetch,
          `${n.url}/object/list-v2/${n.bucketId}`,
          r,
          { headers: n.headers },
          t,
        );
      });
    }
    encodeMetadata(e) {
      return JSON.stringify(e);
    }
    toBase64(e) {
      return typeof Buffer < 'u' ? Buffer.from(e).toString('base64') : btoa(e);
    }
    _getFinalPath(e) {
      return `${this.bucketId}/${e.replace(/^\/+/, '')}`;
    }
    _removeEmptyFolders(e) {
      return e.replace(/^\/|\/$/g, '').replace(/\/+/g, '/');
    }
    applyTransformOptsToQuery(e, t) {
      return (
        t.width && e.set('width', t.width.toString()),
        t.height && e.set('height', t.height.toString()),
        t.resize && e.set('resize', t.resize),
        t.format && e.set('format', t.format),
        t.quality && e.set('quality', t.quality.toString()),
        e
      );
    }
  },
  DEFAULT_HEADERS$1 = { 'X-Client-Info': 'storage-js/2.112.3' },
  StorageBucketApi = class extends BaseApiClient {
    constructor(e, t = {}, n, r) {
      let i = new URL(e);
      r?.useNewHostname &&
        /supabase\.(co|in|red)$/.test(i.hostname) &&
        !i.hostname.includes('storage.supabase.') &&
        (i.hostname = i.hostname.replace('supabase.', 'storage.supabase.'));
      let a = i.href.replace(/\/$/, ''),
        o = _objectSpread2$1(_objectSpread2$1({}, DEFAULT_HEADERS$1), t);
      super(a, o, n, 'storage');
    }
    async listBuckets(e) {
      var t = this;
      return t.handleOperation(async () => {
        let n = t.listBucketOptionsToQueryString(e);
        return await get(t.fetch, `${t.url}/bucket${n}`, { headers: t.headers });
      });
    }
    async getBucket(e) {
      var t = this;
      return t.handleOperation(
        async () => await get(t.fetch, `${t.url}/bucket/${e}`, { headers: t.headers }),
      );
    }
    async createBucket(e, t = { public: !1 }) {
      var n = this;
      return n.handleOperation(
        async () =>
          await post(
            n.fetch,
            `${n.url}/bucket`,
            {
              id: e,
              name: e,
              type: t.type,
              public: t.public,
              file_size_limit: t.fileSizeLimit,
              allowed_mime_types: t.allowedMimeTypes,
            },
            { headers: n.headers },
          ),
      );
    }
    async updateBucket(e, t) {
      var n = this;
      return n.handleOperation(
        async () =>
          await put(
            n.fetch,
            `${n.url}/bucket/${e}`,
            {
              id: e,
              name: e,
              public: t.public,
              file_size_limit: t.fileSizeLimit,
              allowed_mime_types: t.allowedMimeTypes,
            },
            { headers: n.headers },
          ),
      );
    }
    async emptyBucket(e) {
      var t = this;
      return t.handleOperation(
        async () => await post(t.fetch, `${t.url}/bucket/${e}/empty`, {}, { headers: t.headers }),
      );
    }
    async deleteBucket(e) {
      var t = this;
      return t.handleOperation(
        async () => await remove(t.fetch, `${t.url}/bucket/${e}`, {}, { headers: t.headers }),
      );
    }
    async purgeBucketCache(e, t, n) {
      var r = this;
      return r.handleOperation(async () => {
        let i = new URLSearchParams();
        t?.transformations && i.set('transformations', 'true');
        let a = i.toString();
        return await remove(
          r.fetch,
          `${r.url}/cdn/${encodeStoragePath(e)}${a ? `?${a}` : ''}`,
          {},
          { headers: r.headers },
          n,
        );
      });
    }
    listBucketOptionsToQueryString(e) {
      let t = {};
      return (
        e &&
          ('limit' in e && (t.limit = String(e.limit)),
          'offset' in e && (t.offset = String(e.offset)),
          e.search && (t.search = e.search),
          e.sortColumn && (t.sortColumn = e.sortColumn),
          e.sortOrder && (t.sortOrder = e.sortOrder)),
        Object.keys(t).length > 0 ? '?' + new URLSearchParams(t).toString() : ''
      );
    }
  },
  StorageAnalyticsClient = class extends BaseApiClient {
    constructor(e, t = {}, n) {
      let r = e.replace(/\/$/, ''),
        i = _objectSpread2$1(_objectSpread2$1({}, DEFAULT_HEADERS$1), t);
      super(r, i, n, 'storage');
    }
    async createBucket(e) {
      var t = this;
      return t.handleOperation(
        async () => await post(t.fetch, `${t.url}/bucket`, { name: e }, { headers: t.headers }),
      );
    }
    async listBuckets(e) {
      var t = this;
      return t.handleOperation(async () => {
        let n = new URLSearchParams();
        (e?.limit !== void 0 && n.set('limit', e.limit.toString()),
          e?.offset !== void 0 && n.set('offset', e.offset.toString()),
          e?.sortColumn && n.set('sortColumn', e.sortColumn),
          e?.sortOrder && n.set('sortOrder', e.sortOrder),
          e?.search && n.set('search', e.search));
        let r = n.toString(),
          i = r ? `${t.url}/bucket?${r}` : `${t.url}/bucket`;
        return await get(t.fetch, i, { headers: t.headers });
      });
    }
    async deleteBucket(e) {
      var t = this;
      return t.handleOperation(
        async () => await remove(t.fetch, `${t.url}/bucket/${e}`, {}, { headers: t.headers }),
      );
    }
    from(e) {
      var t = this;
      if (!isValidBucketName(e))
        throw new StorageError(
          'Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.',
        );
      let n = new IcebergRestCatalog({
          baseUrl: this.url,
          catalogName: e,
          auth: {
            type: 'custom',
            getHeaders: async () => t.headers,
          },
          fetch: this.fetch,
        }),
        r = this.shouldThrowOnError;
      return new Proxy(n, {
        get(e, t) {
          let n = e[t];
          return typeof n == 'function'
            ? async (...t) => {
                try {
                  return {
                    data: await n.apply(e, t),
                    error: null,
                  };
                } catch (e) {
                  if (r) throw e;
                  return {
                    data: null,
                    error: e,
                  };
                }
              }
            : n;
        },
      });
    }
  },
  VectorIndexApi = class extends BaseApiClient {
    constructor(e, t = {}, n) {
      let r = e.replace(/\/$/, ''),
        i = _objectSpread2$1(
          _objectSpread2$1({}, DEFAULT_HEADERS$1),
          {},
          { 'Content-Type': 'application/json' },
          t,
        );
      super(r, i, n, 'vectors');
    }
    async createIndex(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          (await vectorsApi.post(t.fetch, `${t.url}/CreateIndex`, e, { headers: t.headers })) || {},
      );
    }
    async getIndex(e, t) {
      var n = this;
      return n.handleOperation(
        async () =>
          await vectorsApi.post(
            n.fetch,
            `${n.url}/GetIndex`,
            {
              vectorBucketName: e,
              indexName: t,
            },
            { headers: n.headers },
          ),
      );
    }
    async listIndexes(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await vectorsApi.post(t.fetch, `${t.url}/ListIndexes`, e, { headers: t.headers }),
      );
    }
    async deleteIndex(e, t) {
      var n = this;
      return n.handleOperation(
        async () =>
          (await vectorsApi.post(
            n.fetch,
            `${n.url}/DeleteIndex`,
            {
              vectorBucketName: e,
              indexName: t,
            },
            { headers: n.headers },
          )) || {},
      );
    }
  },
  VectorDataApi = class extends BaseApiClient {
    constructor(e, t = {}, n) {
      let r = e.replace(/\/$/, ''),
        i = _objectSpread2$1(
          _objectSpread2$1({}, DEFAULT_HEADERS$1),
          {},
          { 'Content-Type': 'application/json' },
          t,
        );
      super(r, i, n, 'vectors');
    }
    async putVectors(e) {
      var t = this;
      if (e.vectors.length < 1 || e.vectors.length > 500)
        throw Error('Vector batch size must be between 1 and 500 items');
      return t.handleOperation(
        async () =>
          (await vectorsApi.post(t.fetch, `${t.url}/PutVectors`, e, { headers: t.headers })) || {},
      );
    }
    async getVectors(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await vectorsApi.post(t.fetch, `${t.url}/GetVectors`, e, { headers: t.headers }),
      );
    }
    async listVectors(e) {
      var t = this;
      if (e.segmentCount !== void 0) {
        if (e.segmentCount < 1 || e.segmentCount > 16)
          throw Error('segmentCount must be between 1 and 16');
        if (e.segmentIndex !== void 0 && (e.segmentIndex < 0 || e.segmentIndex >= e.segmentCount))
          throw Error(`segmentIndex must be between 0 and ${e.segmentCount - 1}`);
      }
      return t.handleOperation(
        async () =>
          await vectorsApi.post(t.fetch, `${t.url}/ListVectors`, e, { headers: t.headers }),
      );
    }
    async queryVectors(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await vectorsApi.post(t.fetch, `${t.url}/QueryVectors`, e, { headers: t.headers }),
      );
    }
    async deleteVectors(e) {
      var t = this;
      if (e.keys.length < 1 || e.keys.length > 500)
        throw Error('Keys batch size must be between 1 and 500 items');
      return t.handleOperation(
        async () =>
          (await vectorsApi.post(t.fetch, `${t.url}/DeleteVectors`, e, { headers: t.headers })) ||
          {},
      );
    }
  },
  VectorBucketApi = class extends BaseApiClient {
    constructor(e, t = {}, n) {
      let r = e.replace(/\/$/, ''),
        i = _objectSpread2$1(
          _objectSpread2$1({}, DEFAULT_HEADERS$1),
          {},
          { 'Content-Type': 'application/json' },
          t,
        );
      super(r, i, n, 'vectors');
    }
    async createBucket(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          (await vectorsApi.post(
            t.fetch,
            `${t.url}/CreateVectorBucket`,
            { vectorBucketName: e },
            { headers: t.headers },
          )) || {},
      );
    }
    async getBucket(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await vectorsApi.post(
            t.fetch,
            `${t.url}/GetVectorBucket`,
            { vectorBucketName: e },
            { headers: t.headers },
          ),
      );
    }
    async listBuckets(e = {}) {
      var t = this;
      return t.handleOperation(
        async () =>
          await vectorsApi.post(t.fetch, `${t.url}/ListVectorBuckets`, e, { headers: t.headers }),
      );
    }
    async deleteBucket(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          (await vectorsApi.post(
            t.fetch,
            `${t.url}/DeleteVectorBucket`,
            { vectorBucketName: e },
            { headers: t.headers },
          )) || {},
      );
    }
  },
  StorageVectorsClient = class extends VectorBucketApi {
    constructor(e, t = {}) {
      super(e, t.headers || {}, t.fetch);
    }
    from(e) {
      return new VectorBucketScope(this.url, this.headers, e, this.fetch);
    }
    async createBucket(e) {
      var t = () => super.createBucket,
        n = this;
      return t().call(n, e);
    }
    async getBucket(e) {
      var t = () => super.getBucket,
        n = this;
      return t().call(n, e);
    }
    async listBuckets(e = {}) {
      var t = () => super.listBuckets,
        n = this;
      return t().call(n, e);
    }
    async deleteBucket(e) {
      var t = () => super.deleteBucket,
        n = this;
      return t().call(n, e);
    }
  },
  VectorBucketScope = class extends VectorIndexApi {
    constructor(e, t, n, r) {
      (super(e, t, r), (this.vectorBucketName = n));
    }
    async createIndex(e) {
      var t = () => super.createIndex,
        n = this;
      return t().call(
        n,
        _objectSpread2$1(_objectSpread2$1({}, e), {}, { vectorBucketName: n.vectorBucketName }),
      );
    }
    async listIndexes(e = {}) {
      var t = () => super.listIndexes,
        n = this;
      return t().call(
        n,
        _objectSpread2$1(_objectSpread2$1({}, e), {}, { vectorBucketName: n.vectorBucketName }),
      );
    }
    async getIndex(e) {
      var t = () => super.getIndex,
        n = this;
      return t().call(n, n.vectorBucketName, e);
    }
    async deleteIndex(e) {
      var t = () => super.deleteIndex,
        n = this;
      return t().call(n, n.vectorBucketName, e);
    }
    index(e) {
      return new VectorIndexScope(this.url, this.headers, this.vectorBucketName, e, this.fetch);
    }
  },
  VectorIndexScope = class extends VectorDataApi {
    constructor(e, t, n, r, i) {
      (super(e, t, i), (this.vectorBucketName = n), (this.indexName = r));
    }
    async putVectors(e) {
      var t = () => super.putVectors,
        n = this;
      return t().call(
        n,
        _objectSpread2$1(
          _objectSpread2$1({}, e),
          {},
          {
            vectorBucketName: n.vectorBucketName,
            indexName: n.indexName,
          },
        ),
      );
    }
    async getVectors(e) {
      var t = () => super.getVectors,
        n = this;
      return t().call(
        n,
        _objectSpread2$1(
          _objectSpread2$1({}, e),
          {},
          {
            vectorBucketName: n.vectorBucketName,
            indexName: n.indexName,
          },
        ),
      );
    }
    async listVectors(e = {}) {
      var t = () => super.listVectors,
        n = this;
      return t().call(
        n,
        _objectSpread2$1(
          _objectSpread2$1({}, e),
          {},
          {
            vectorBucketName: n.vectorBucketName,
            indexName: n.indexName,
          },
        ),
      );
    }
    async queryVectors(e) {
      var t = () => super.queryVectors,
        n = this;
      return t().call(
        n,
        _objectSpread2$1(
          _objectSpread2$1({}, e),
          {},
          {
            vectorBucketName: n.vectorBucketName,
            indexName: n.indexName,
          },
        ),
      );
    }
    async deleteVectors(e) {
      var t = () => super.deleteVectors,
        n = this;
      return t().call(
        n,
        _objectSpread2$1(
          _objectSpread2$1({}, e),
          {},
          {
            vectorBucketName: n.vectorBucketName,
            indexName: n.indexName,
          },
        ),
      );
    }
  },
  StorageClient = class extends StorageBucketApi {
    constructor(e, t = {}, n, r) {
      super(e, t, n, r);
    }
    from(e) {
      return new StorageFileApi(this.url, this.headers, e, this.fetch);
    }
    get vectors() {
      return new StorageVectorsClient(this.url + '/vector', {
        headers: this.headers,
        fetch: this.fetch,
      });
    }
    get analytics() {
      return new StorageAnalyticsClient(this.url + '/iceberg', this.headers, this.fetch);
    }
  },
  version$1 = '2.112.3',
  AUTO_REFRESH_TICK_DURATION_MS = 3e4,
  AUTO_REFRESH_TICK_THRESHOLD = 3,
  EXPIRY_MARGIN_MS = 3 * AUTO_REFRESH_TICK_DURATION_MS,
  REFRESH_FAILURE_COOLDOWN_MS = 2 * AUTO_REFRESH_TICK_DURATION_MS,
  GOTRUE_URL = 'http://localhost:9999',
  STORAGE_KEY = 'supabase.auth.token',
  DEFAULT_HEADERS = { 'X-Client-Info': `gotrue-js/${version$1}` },
  API_VERSION_HEADER_NAME = 'X-Supabase-Api-Version',
  API_VERSIONS = {
    '2024-01-01': {
      timestamp: Date.parse('2024-01-01T00:00:00.0Z'),
      name: '2024-01-01',
    },
  },
  BASE64URL_REGEX = /^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,
  PKCE_FLOW_ID_PARAM = 'sb_flow_id',
  JWKS_TTL = 6e5,
  AuthError = class extends Error {
    constructor(e, t, n) {
      (super(e),
        (this.__isAuthError = !0),
        (this.name = 'AuthError'),
        (this.status = t),
        (this.code = n));
    }
    toJSON() {
      return {
        name: this.name,
        message: this.message,
        status: this.status,
        code: this.code,
      };
    }
  };
function isAuthError(e) {
  return typeof e == 'object' && !!e && '__isAuthError' in e;
}
var AuthApiError = class extends AuthError {
  constructor(e, t, n) {
    (super(e, t, n), (this.name = 'AuthApiError'), (this.status = t), (this.code = n));
  }
};
function isAuthApiError(e) {
  return isAuthError(e) && e.name === 'AuthApiError';
}
var AuthUnknownError = class extends AuthError {
    constructor(e, t) {
      (super(e), (this.name = 'AuthUnknownError'), (this.originalError = t));
    }
  },
  CustomAuthError = class extends AuthError {
    constructor(e, t, n, r) {
      (super(e, n, r), (this.name = t), (this.status = n));
    }
  },
  AuthSessionMissingError = class extends CustomAuthError {
    constructor() {
      super('Auth session missing!', 'AuthSessionMissingError', 400, void 0);
    }
  };
function isAuthSessionMissingError(e) {
  return isAuthError(e) && e.name === 'AuthSessionMissingError';
}
var AuthInvalidTokenResponseError = class extends CustomAuthError {
    constructor() {
      super('Auth session or user missing', 'AuthInvalidTokenResponseError', 500, void 0);
    }
  },
  AuthInvalidCredentialsError = class extends CustomAuthError {
    constructor(e) {
      super(e, 'AuthInvalidCredentialsError', 400, void 0);
    }
  },
  AuthImplicitGrantRedirectError = class extends CustomAuthError {
    constructor(e, t = null) {
      (super(e, 'AuthImplicitGrantRedirectError', 500, void 0),
        (this.details = null),
        (this.details = t));
    }
    toJSON() {
      return Object.assign(Object.assign({}, super.toJSON()), { details: this.details });
    }
  };
function isAuthImplicitGrantRedirectError(e) {
  return isAuthError(e) && e.name === 'AuthImplicitGrantRedirectError';
}
var AuthPKCEGrantCodeExchangeError = class extends CustomAuthError {
    constructor(e, t = null) {
      (super(e, 'AuthPKCEGrantCodeExchangeError', 500, void 0),
        (this.details = null),
        (this.details = t));
    }
    toJSON() {
      return Object.assign(Object.assign({}, super.toJSON()), { details: this.details });
    }
  },
  AuthPKCECodeVerifierMissingError = class extends CustomAuthError {
    constructor() {
      super(
        'PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.',
        'AuthPKCECodeVerifierMissingError',
        400,
        'pkce_code_verifier_not_found',
      );
    }
  },
  AuthRetryableFetchError = class extends CustomAuthError {
    constructor(e, t) {
      super(e, 'AuthRetryableFetchError', t, void 0);
    }
  };
function isAuthRetryableFetchError(e) {
  return isAuthError(e) && e.name === 'AuthRetryableFetchError';
}
var AuthRefreshDiscardedError = class extends CustomAuthError {
  constructor(
    e = 'Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)',
  ) {
    super(e, 'AuthRefreshDiscardedError', 409, void 0);
  }
};
function isAuthRefreshDiscardedError(e) {
  return isAuthError(e) && e.name === 'AuthRefreshDiscardedError';
}
var AuthWeakPasswordError = class extends CustomAuthError {
    constructor(e, t, n) {
      (super(e, 'AuthWeakPasswordError', t, 'weak_password'), (this.reasons = n));
    }
    toJSON() {
      return Object.assign(Object.assign({}, super.toJSON()), { reasons: this.reasons });
    }
  },
  AuthInvalidJwtError = class extends CustomAuthError {
    constructor(e) {
      super(e, 'AuthInvalidJwtError', 400, 'invalid_jwt');
    }
  },
  TO_BASE64URL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'.split(''),
  IGNORE_BASE64URL = ' 	\n\r='.split(''),
  FROM_BASE64URL = (() => {
    let e = Array(128);
    for (let t = 0; t < e.length; t += 1) e[t] = -1;
    for (let t = 0; t < IGNORE_BASE64URL.length; t += 1) e[IGNORE_BASE64URL[t].charCodeAt(0)] = -2;
    for (let t = 0; t < TO_BASE64URL.length; t += 1) e[TO_BASE64URL[t].charCodeAt(0)] = t;
    return e;
  })();
function byteToBase64URL(e, t, n) {
  if (e !== null)
    for (t.queue = (t.queue << 8) | e, t.queuedBits += 8; t.queuedBits >= 6;)
      (n(TO_BASE64URL[(t.queue >> (t.queuedBits - 6)) & 63]), (t.queuedBits -= 6));
  else if (t.queuedBits > 0)
    for (t.queue <<= 6 - t.queuedBits, t.queuedBits = 6; t.queuedBits >= 6;)
      (n(TO_BASE64URL[(t.queue >> (t.queuedBits - 6)) & 63]), (t.queuedBits -= 6));
}
function byteFromBase64URL(e, t, n) {
  let r = FROM_BASE64URL[e];
  if (r > -1)
    for (t.queue = (t.queue << 6) | r, t.queuedBits += 6; t.queuedBits >= 8;)
      (n((t.queue >> (t.queuedBits - 8)) & 255), (t.queuedBits -= 8));
  else if (r === -2) return;
  else throw Error(`Invalid Base64-URL character "${String.fromCharCode(e)}"`);
}
function stringFromBase64URL(e) {
  let t = [],
    n = (e) => {
      t.push(String.fromCodePoint(e));
    },
    r = {
      utf8seq: 0,
      codepoint: 0,
    },
    i = {
      queue: 0,
      queuedBits: 0,
    },
    a = (e) => {
      stringFromUTF8(e, r, n);
    };
  for (let t = 0; t < e.length; t += 1) byteFromBase64URL(e.charCodeAt(t), i, a);
  return t.join('');
}
function codepointToUTF8(e, t) {
  if (e <= 127) {
    t(e);
    return;
  }
  if (e <= 2047) {
    (t(192 | (e >> 6)), t(128 | (e & 63)));
    return;
  }
  if (e <= 65535) {
    (t(224 | (e >> 12)), t(128 | ((e >> 6) & 63)), t(128 | (e & 63)));
    return;
  }
  if (e <= 1114111) {
    (t(240 | (e >> 18)), t(128 | ((e >> 12) & 63)), t(128 | ((e >> 6) & 63)), t(128 | (e & 63)));
    return;
  }
  throw Error(`Unrecognized Unicode codepoint: ${e.toString(16)}`);
}
function stringToUTF8(e, t) {
  for (let n = 0; n < e.length; n += 1) {
    let r = e.charCodeAt(n);
    if (r > 55295 && r <= 56319) {
      let t = ((r - 55296) * 1024) & 65535;
      ((r = (((e.charCodeAt(n + 1) - 56320) & 65535) | t) + 65536), (n += 1));
    }
    codepointToUTF8(r, t);
  }
}
function stringFromUTF8(e, t, n) {
  if (t.utf8seq === 0) {
    if (e <= 127) {
      n(e);
      return;
    }
    for (let n = 1; n < 6; n += 1)
      if (!((e >> (7 - n)) & 1)) {
        t.utf8seq = n;
        break;
      }
    if (t.utf8seq === 2) t.codepoint = e & 31;
    else if (t.utf8seq === 3) t.codepoint = e & 15;
    else if (t.utf8seq === 4) t.codepoint = e & 7;
    else throw Error('Invalid UTF-8 sequence');
    --t.utf8seq;
  } else if (t.utf8seq > 0) {
    if (e <= 127) throw Error('Invalid UTF-8 sequence');
    ((t.codepoint = (t.codepoint << 6) | (e & 63)), --t.utf8seq, t.utf8seq === 0 && n(t.codepoint));
  }
}
function base64UrlToUint8Array(e) {
  let t = [],
    n = {
      queue: 0,
      queuedBits: 0,
    },
    r = (e) => {
      t.push(e);
    };
  for (let t = 0; t < e.length; t += 1) byteFromBase64URL(e.charCodeAt(t), n, r);
  return new Uint8Array(t);
}
function stringToUint8Array(e) {
  let t = [];
  return (stringToUTF8(e, (e) => t.push(e)), new Uint8Array(t));
}
function bytesToBase64URL(e) {
  let t = [],
    n = {
      queue: 0,
      queuedBits: 0,
    },
    r = (e) => {
      t.push(e);
    };
  return (e.forEach((e) => byteToBase64URL(e, n, r)), byteToBase64URL(null, n, r), t.join(''));
}
//#endregion
//#region node_modules/@supabase/auth-js/dist/module/lib/helpers.js
function expiresAt(e) {
  return Math.round(Date.now() / 1e3) + e;
}
function generateCallbackId() {
  return Symbol('auth-callback');
}
var isBrowser = () => typeof window < 'u' && typeof document < 'u',
  localStorageWriteTests = {
    tested: !1,
    writable: !1,
  },
  supportsLocalStorage = () => {
    if (!isBrowser()) return !1;
    try {
      if (typeof globalThis.localStorage != 'object') return !1;
    } catch {
      return !1;
    }
    if (localStorageWriteTests.tested) return localStorageWriteTests.writable;
    let e = `lswt-${Math.random()}${Math.random()}`;
    try {
      (globalThis.localStorage.setItem(e, e),
        globalThis.localStorage.removeItem(e),
        (localStorageWriteTests.tested = !0),
        (localStorageWriteTests.writable = !0));
    } catch {
      ((localStorageWriteTests.tested = !0), (localStorageWriteTests.writable = !1));
    }
    return localStorageWriteTests.writable;
  };
function parseParametersFromURL(e) {
  let t = {},
    n = new URL(e);
  if (n.hash && n.hash[0] === '#')
    try {
      new URLSearchParams(n.hash.substring(1)).forEach((e, n) => {
        t[n] = e;
      });
    } catch {}
  return (
    n.searchParams.forEach((e, n) => {
      t[n] = e;
    }),
    t
  );
}
var resolveFetch$1 = (e) => (e ? (...t) => e(...t) : (...e) => fetch(...e)),
  looksLikeFetchResponse = (e) =>
    typeof e == 'object' &&
    !!e &&
    'status' in e &&
    'ok' in e &&
    'json' in e &&
    typeof e.json == 'function',
  setItemAsync = async (e, t, n) => {
    await e.setItem(t, JSON.stringify(n));
  },
  getItemAsync = async (e, t) => {
    let n = await e.getItem(t);
    if (!n) return null;
    try {
      return JSON.parse(n);
    } catch {
      return null;
    }
  },
  removeItemAsync = async (e, t) => {
    await e.removeItem(t);
  },
  Deferred = class e {
    constructor() {
      this.promise = new e.promiseConstructor((e, t) => {
        ((this.resolve = e), (this.reject = t));
      });
    }
  };
Deferred.promiseConstructor = Promise;
function decodeJWT(e) {
  let t = e.split('.');
  if (t.length !== 3) throw new AuthInvalidJwtError('Invalid JWT structure');
  for (let e = 0; e < t.length; e++)
    if (!BASE64URL_REGEX.test(t[e])) throw new AuthInvalidJwtError('JWT not in base64url format');
  return {
    header: JSON.parse(stringFromBase64URL(t[0])),
    payload: JSON.parse(stringFromBase64URL(t[1])),
    signature: base64UrlToUint8Array(t[2]),
    raw: {
      header: t[0],
      payload: t[1],
    },
  };
}
async function sleep(e) {
  return await new Promise((t) => {
    setTimeout(() => t(null), e);
  });
}
function retryable(e, t) {
  return new Promise((n, r) => {
    (async () => {
      for (let i = 0; i < Infinity; i++)
        try {
          let r = await e(i);
          if (!t(i, null, r)) {
            n(r);
            return;
          }
        } catch (e) {
          if (!t(i, e)) {
            r(e);
            return;
          }
        }
    })();
  });
}
function dec2hex(e) {
  return ('0' + e.toString(16)).substr(-2);
}
function generatePKCEVerifier() {
  let e = 56,
    t = /* @__PURE__ */ new Uint32Array(56);
  if (typeof crypto > 'u') {
    let e = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~',
      t = 66,
      n = '';
    for (let e = 0; e < 56; e++)
      n += 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~'.charAt(
        Math.floor(Math.random() * 66),
      );
    return n;
  }
  return (crypto.getRandomValues(t), Array.from(t, dec2hex).join(''));
}
async function sha256(e) {
  let t = new TextEncoder().encode(e),
    n = await crypto.subtle.digest('SHA-256', t),
    r = new Uint8Array(n);
  return Array.from(r)
    .map((e) => String.fromCharCode(e))
    .join('');
}
async function generatePKCEChallenge(e) {
  if (!(typeof crypto < 'u' && crypto.subtle !== void 0 && typeof TextEncoder < 'u'))
    return (
      console.warn(
        'WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256.',
      ),
      e
    );
  let t = await sha256(e);
  return btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
var PKCE_FLOW_ID_PATTERN = /^[a-zA-Z0-9_-]{8,64}$/;
function validatePKCEFlowId(e) {
  return typeof e == 'string' && PKCE_FLOW_ID_PATTERN.test(e) ? e : null;
}
function generatePKCEFlowId() {
  if (typeof crypto < 'u' && typeof crypto.getRandomValues == 'function') {
    let e = /* @__PURE__ */ new Uint8Array(16);
    return (crypto.getRandomValues(e), Array.from(e, dec2hex).join(''));
  }
  let e = '';
  for (let t = 0; t < 32; t++) e += Math.floor(Math.random() * 16).toString(16);
  return e;
}
var pkceVerifierSlotKey = (e, t) => `${e}-flow-${t}-code-verifier`,
  pkceFlowIndexKey = (e) => `${e}-flows-code-verifier`;
async function getPKCEFlowIndex(e, t) {
  let n = await getItemAsync(e, pkceFlowIndexKey(t));
  return Array.isArray(n) ? n.filter((e) => validatePKCEFlowId(e) !== null) : [];
}
async function storePKCEVerifier(e, t, n, r, i) {
  await setItemAsync(e, pkceVerifierSlotKey(t, n), r);
  let a = (await getPKCEFlowIndex(e, t)).filter((e) => e !== n);
  for (a.push(n); a.length > 5;) {
    let n = a.shift();
    (await removeItemAsync(e, pkceVerifierSlotKey(t, n)), i?.(n));
  }
  (await setItemAsync(e, pkceFlowIndexKey(t), a), await setItemAsync(e, `${t}-code-verifier`, r));
}
async function retrievePKCEVerifier(e, t, n) {
  if (n) {
    let r = await getItemAsync(e, pkceVerifierSlotKey(t, n));
    return {
      verifier: typeof r == 'string' ? r : null,
      flowId: n,
    };
  }
  let r = await getItemAsync(e, `${t}-code-verifier`);
  return {
    verifier: typeof r == 'string' ? r : null,
    flowId: null,
  };
}
async function removePKCEVerifier(e, t, n) {
  let r = `${t}-code-verifier`;
  if (!n) {
    await removeItemAsync(e, r);
    return;
  }
  let i = pkceVerifierSlotKey(t, n),
    a = await getItemAsync(e, i);
  await removeItemAsync(e, i);
  let o = await getPKCEFlowIndex(e, t),
    s = o.filter((e) => e !== n);
  (s.length !== o.length &&
    (s.length > 0
      ? await setItemAsync(e, pkceFlowIndexKey(t), s)
      : await removeItemAsync(e, pkceFlowIndexKey(t))),
    a != null && a === (await getItemAsync(e, r)) && (await removeItemAsync(e, r)));
}
async function removeAllPKCEVerifiers(e, t) {
  let n = await getPKCEFlowIndex(e, t);
  for (let r of n) await removeItemAsync(e, pkceVerifierSlotKey(t, r));
  (await removeItemAsync(e, pkceFlowIndexKey(t)), await removeItemAsync(e, `${t}-code-verifier`));
}
function appendFlowIdToRedirectTo(e, t) {
  let n = e.indexOf('#'),
    r = n === -1 ? e : e.slice(0, n),
    i = n === -1 ? '' : e.slice(n),
    a = r.indexOf('?');
  if (a !== -1) {
    let e = r.slice(0, a),
      t = r
        .slice(a + 1)
        .split('&')
        .filter((e) => e !== '' && e !== 'sb_flow_id' && !e.startsWith('sb_flow_id='));
    r = t.length > 0 ? `${e}?${t.join('&')}` : e;
  }
  let o = r.includes('?') ? '&' : '?';
  return `${r}${o}${PKCE_FLOW_ID_PARAM}=${encodeURIComponent(t)}${i}`;
}
async function getCodeChallengeAndMethod(e, t, n = !1, r) {
  let i = generatePKCEVerifier(),
    a = i;
  n && (a += '/recovery');
  let o = generatePKCEFlowId();
  await storePKCEVerifier(e, t, o, a, r);
  let s = await generatePKCEChallenge(i);
  return [s, i === s ? 'plain' : 's256', o];
}
var API_VERSION_REGEX = /^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;
function parseResponseAPIVersion(e) {
  let t = e.headers.get(API_VERSION_HEADER_NAME);
  if (!t || !t.match(API_VERSION_REGEX)) return null;
  try {
    return /* @__PURE__ */ new Date(`${t}T00:00:00.0Z`);
  } catch {
    return null;
  }
}
function validateExp(e) {
  if (!e) throw Error('Missing exp claim');
  if (e <= Math.floor(Date.now() / 1e3)) throw Error('JWT has expired');
}
function getAlgorithm(e) {
  switch (e) {
    case 'RS256':
      return {
        name: 'RSASSA-PKCS1-v1_5',
        hash: { name: 'SHA-256' },
      };
    case 'ES256':
      return {
        name: 'ECDSA',
        namedCurve: 'P-256',
        hash: { name: 'SHA-256' },
      };
    default:
      throw Error('Invalid alg claim');
  }
}
var UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function validateUUID(e) {
  if (!UUID_REGEX.test(e))
    throw Error('@supabase/auth-js: Expected parameter to be UUID but is not');
}
function assertPasskeyExperimentalEnabled(e) {
  if (!e.passkey)
    throw Error(
      '@supabase/auth-js: the passkey API is experimental and disabled by default. Enable it by passing `auth: { experimental: { passkey: true } }` to createClient (or to the GoTrueClient constructor).',
    );
}
function userNotAvailableProxy() {
  return new Proxy(
    {},
    {
      get: (e, t) => {
        if (t === '__isUserNotAvailableProxy') return !0;
        if (typeof t == 'symbol') {
          let e = t.toString();
          if (
            e === 'Symbol(Symbol.toPrimitive)' ||
            e === 'Symbol(Symbol.toStringTag)' ||
            e === 'Symbol(util.inspect.custom)'
          )
            return;
        }
        throw Error(
          `@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`,
        );
      },
      set: (e, t) => {
        throw Error(
          `@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`,
        );
      },
      deleteProperty: (e, t) => {
        throw Error(
          `@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`,
        );
      },
    },
  );
}
function insecureUserWarningProxy(e, t) {
  return new Proxy(e, {
    get: (e, n, r) => {
      if (n === '__isInsecureUserWarningProxy') return !0;
      if (typeof n == 'symbol') {
        let t = n.toString();
        if (
          t === 'Symbol(Symbol.toPrimitive)' ||
          t === 'Symbol(Symbol.toStringTag)' ||
          t === 'Symbol(util.inspect.custom)' ||
          t === 'Symbol(nodejs.util.inspect.custom)'
        )
          return Reflect.get(e, n, r);
      }
      return (
        !t.value &&
          typeof n == 'string' &&
          (console.warn(
            'Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server.',
          ),
          (t.value = !0)),
        Reflect.get(e, n, r)
      );
    },
  });
}
function deepClone(e) {
  return JSON.parse(JSON.stringify(e));
}
//#endregion
//#region node_modules/@supabase/auth-js/dist/module/lib/fetch.js
var _getErrorMessage = (e) => {
    if (typeof e == 'object' && e) {
      let t = e;
      if (typeof t.msg == 'string') return t.msg;
      if (typeof t.message == 'string') return t.message;
      if (typeof t.error_description == 'string') return t.error_description;
      if (typeof t.error == 'string') return t.error;
    }
    return JSON.stringify(e);
  },
  NETWORK_ERROR_CODES = [
    500, 501, 502, 503, 504, 520, 521, 522, 523, 524, 525, 526, 527, 528, 529, 530,
  ];
async function handleError(e) {
  var t;
  if (!looksLikeFetchResponse(e)) throw new AuthRetryableFetchError(_getErrorMessage(e), 0);
  let n;
  try {
    n = await e.json();
  } catch (t) {
    throw NETWORK_ERROR_CODES.includes(e.status)
      ? new AuthRetryableFetchError(e.statusText || `HTTP ${e.status}`, e.status)
      : new AuthUnknownError(_getErrorMessage(t), t);
  }
  if (NETWORK_ERROR_CODES.includes(e.status))
    throw new AuthRetryableFetchError(_getErrorMessage(n), e.status);
  let r,
    i = parseResponseAPIVersion(e);
  if (
    (i &&
    i.getTime() >= API_VERSIONS['2024-01-01'].timestamp &&
    typeof n == 'object' &&
    n &&
    typeof n.code == 'string'
      ? (r = n.code)
      : typeof n == 'object' && n && typeof n.error_code == 'string' && (r = n.error_code),
    !r)
  ) {
    if (
      typeof n == 'object' &&
      n &&
      typeof n.weak_password == 'object' &&
      n.weak_password &&
      Array.isArray(n.weak_password.reasons) &&
      n.weak_password.reasons.length &&
      n.weak_password.reasons.reduce((e, t) => e && typeof t == 'string', !0)
    )
      throw new AuthWeakPasswordError(_getErrorMessage(n), e.status, n.weak_password.reasons);
  } else if (r === 'weak_password')
    throw new AuthWeakPasswordError(_getErrorMessage(n), e.status, n.weak_password?.reasons || []);
  else if (r === 'session_not_found') throw new AuthSessionMissingError();
  throw new AuthApiError(_getErrorMessage(n), e.status || 500, r);
}
var _getRequestParams = (e, t, n, r) => {
  let i = {
    method: e,
    headers: t?.headers || {},
  };
  return e === 'GET'
    ? i
    : ((i.headers = Object.assign(
        { 'Content-Type': 'application/json;charset=UTF-8' },
        t?.headers,
      )),
      (i.body = JSON.stringify(r)),
      Object.assign(Object.assign({}, i), n));
};
async function _request(e, t, n, r) {
  var i;
  let a = Object.assign({}, r?.headers);
  (a['X-Supabase-Api-Version'] || (a[API_VERSION_HEADER_NAME] = API_VERSIONS['2024-01-01'].name),
    r?.jwt && (a.Authorization = `Bearer ${r.jwt}`));
  let o = r?.query ?? {};
  r?.redirectTo && (o.redirect_to = r.redirectTo);
  let s = await _handleRequest(
    e,
    t,
    n + (Object.keys(o).length ? '?' + new URLSearchParams(o).toString() : ''),
    {
      headers: a,
      noResolveJson: r?.noResolveJson,
    },
    {},
    r?.body,
  );
  return r?.xform
    ? r?.xform(s)
    : {
        data: Object.assign({}, s),
        error: null,
      };
}
async function _handleRequest(e, t, n, r, i, a) {
  let o = _getRequestParams(t, r, i, a),
    s;
  try {
    s = await e(n, Object.assign({}, o));
  } catch (e) {
    throw new AuthRetryableFetchError(_getErrorMessage(e), 0);
  }
  if ((s.ok || (await handleError(s)), r?.noResolveJson)) return s;
  try {
    return await s.json();
  } catch (e) {
    await handleError(e);
  }
}
function _sessionResponse(e) {
  var t;
  let n = null;
  hasSession(e) &&
    ((n = Object.assign({}, e)), e.expires_at || (n.expires_at = expiresAt(e.expires_in)));
  let r = e.user ?? (typeof e?.id == 'string' ? e : null);
  return {
    data: {
      session: n,
      user: r,
    },
    error: null,
  };
}
function _sessionResponsePassword(e) {
  let t = _sessionResponse(e);
  return (
    !t.error &&
      e.weak_password &&
      typeof e.weak_password == 'object' &&
      Array.isArray(e.weak_password.reasons) &&
      e.weak_password.reasons.length &&
      e.weak_password.message &&
      typeof e.weak_password.message == 'string' &&
      e.weak_password.reasons.reduce((e, t) => e && typeof t == 'string', !0) &&
      (t.data.weak_password = e.weak_password),
    t
  );
}
function _userResponse(e) {
  var t;
  return {
    data: { user: e.user ?? e },
    error: null,
  };
}
function _ssoResponse(e) {
  return {
    data: e,
    error: null,
  };
}
function _generateLinkResponse(e) {
  let { action_link: t, email_otp: n, hashed_token: r, redirect_to: i, verification_type: a } = e,
    o = __rest(e, ['action_link', 'email_otp', 'hashed_token', 'redirect_to', 'verification_type']);
  return {
    data: {
      properties: {
        action_link: t,
        email_otp: n,
        hashed_token: r,
        redirect_to: i,
        verification_type: a,
      },
      user: Object.assign({}, o),
    },
    error: null,
  };
}
function _noResolveJsonResponse(e) {
  return e;
}
function hasSession(e) {
  return !!e.access_token && !!e.refresh_token && !!e.expires_in;
}
//#endregion
//#region node_modules/@supabase/auth-js/dist/module/lib/types.js
var SIGN_OUT_SCOPES = ['global', 'local', 'others'],
  GoTrueAdminApi = class {
    constructor({ url: e = '', headers: t = {}, fetch: n, experimental: r }) {
      ((this.url = e),
        (this.headers = t),
        (this.fetch = resolveFetch$1(n)),
        (this.experimental = r ?? {}),
        (this.mfa = {
          listFactors: this._listFactors.bind(this),
          deleteFactor: this._deleteFactor.bind(this),
        }),
        (this.oauth = {
          listClients: this._listOAuthClients.bind(this),
          createClient: this._createOAuthClient.bind(this),
          getClient: this._getOAuthClient.bind(this),
          updateClient: this._updateOAuthClient.bind(this),
          deleteClient: this._deleteOAuthClient.bind(this),
          regenerateClientSecret: this._regenerateOAuthClientSecret.bind(this),
        }),
        (this.customProviders = {
          listProviders: this._listCustomProviders.bind(this),
          createProvider: this._createCustomProvider.bind(this),
          getProvider: this._getCustomProvider.bind(this),
          updateProvider: this._updateCustomProvider.bind(this),
          deleteProvider: this._deleteCustomProvider.bind(this),
        }),
        (this.passkey = {
          listPasskeys: this._adminListPasskeys.bind(this),
          deletePasskey: this._adminDeletePasskey.bind(this),
        }));
    }
    async signOut(e, t = SIGN_OUT_SCOPES[0]) {
      if (SIGN_OUT_SCOPES.indexOf(t) < 0)
        throw Error(
          `@supabase/auth-js: Parameter scope must be one of ${SIGN_OUT_SCOPES.join(', ')}`,
        );
      try {
        return (
          await _request(this.fetch, 'POST', `${this.url}/logout?scope=${t}`, {
            headers: this.headers,
            jwt: e,
            noResolveJson: !0,
          }),
          {
            data: null,
            error: null,
          }
        );
      } catch (e) {
        if (isAuthError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
    async inviteUserByEmail(e, t = {}) {
      try {
        return await _request(this.fetch, 'POST', `${this.url}/invite`, {
          body: {
            email: e,
            data: t.data,
          },
          headers: this.headers,
          redirectTo: t.redirectTo,
          xform: _userResponse,
        });
      } catch (e) {
        if (isAuthError(e))
          return {
            data: { user: null },
            error: e,
          };
        throw e;
      }
    }
    async generateLink(e) {
      try {
        let { options: t } = e,
          n = __rest(e, ['options']),
          r = Object.assign(Object.assign({}, n), t);
        return (
          'newEmail' in n && ((r.new_email = n?.newEmail), delete r.newEmail),
          await _request(this.fetch, 'POST', `${this.url}/admin/generate_link`, {
            body: r,
            headers: this.headers,
            xform: _generateLinkResponse,
            redirectTo: t?.redirectTo,
          })
        );
      } catch (e) {
        if (isAuthError(e))
          return {
            data: {
              properties: null,
              user: null,
            },
            error: e,
          };
        throw e;
      }
    }
    async createUser(e) {
      try {
        return await _request(this.fetch, 'POST', `${this.url}/admin/users`, {
          body: e,
          headers: this.headers,
          xform: _userResponse,
        });
      } catch (e) {
        if (isAuthError(e))
          return {
            data: { user: null },
            error: e,
          };
        throw e;
      }
    }
    async listUsers(e) {
      var t, n, r, i, a, o, s;
      try {
        let t = {
            nextPage: null,
            lastPage: 0,
            total: 0,
          },
          n = await _request(this.fetch, 'GET', `${this.url}/admin/users`, {
            headers: this.headers,
            noResolveJson: !0,
            query: {
              page: e?.page?.toString() ?? '',
              per_page: e?.perPage?.toString() ?? '',
            },
            xform: _noResolveJsonResponse,
          });
        if (n.error) throw n.error;
        let r = await n.json(),
          i = n.headers.get('x-total-count') ?? 0,
          a = n.headers.get('link')?.split(',') ?? [];
        return (
          a.length > 0 &&
            (a.forEach((e) => {
              let n = parseInt(e.split(';')[0].split('=')[1].substring(0, 1)),
                r = JSON.parse(e.split(';')[1].split('=')[1]);
              t[`${r}Page`] = n;
            }),
            (t.total = parseInt(i))),
          {
            data: Object.assign(Object.assign({}, r), t),
            error: null,
          }
        );
      } catch (e) {
        if (isAuthError(e))
          return {
            data: { users: [] },
            error: e,
          };
        throw e;
      }
    }
    async getUserById(e) {
      validateUUID(e);
      try {
        return await _request(this.fetch, 'GET', `${this.url}/admin/users/${e}`, {
          headers: this.headers,
          xform: _userResponse,
        });
      } catch (e) {
        if (isAuthError(e))
          return {
            data: { user: null },
            error: e,
          };
        throw e;
      }
    }
    async updateUserById(e, t) {
      validateUUID(e);
      try {
        return await _request(this.fetch, 'PUT', `${this.url}/admin/users/${e}`, {
          body: t,
          headers: this.headers,
          xform: _userResponse,
        });
      } catch (e) {
        if (isAuthError(e))
          return {
            data: { user: null },
            error: e,
          };
        throw e;
      }
    }
    async deleteUser(e, t = !1) {
      validateUUID(e);
      try {
        return await _request(this.fetch, 'DELETE', `${this.url}/admin/users/${e}`, {
          headers: this.headers,
          body: { should_soft_delete: t },
          xform: _userResponse,
        });
      } catch (e) {
        if (isAuthError(e))
          return {
            data: { user: null },
            error: e,
          };
        throw e;
      }
    }
    async _listFactors(e) {
      validateUUID(e.userId);
      try {
        let { data: t, error: n } = await _request(
          this.fetch,
          'GET',
          `${this.url}/admin/users/${e.userId}/factors`,
          {
            headers: this.headers,
            xform: (e) => ({
              data: { factors: e },
              error: null,
            }),
          },
        );
        return {
          data: t,
          error: n,
        };
      } catch (e) {
        if (isAuthError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
    async _deleteFactor(e) {
      (validateUUID(e.userId), validateUUID(e.id));
      try {
        return {
          data: await _request(
            this.fetch,
            'DELETE',
            `${this.url}/admin/users/${e.userId}/factors/${e.id}`,
            { headers: this.headers },
          ),
          error: null,
        };
      } catch (e) {
        if (isAuthError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
    async _listOAuthClients(e) {
      var t, n, r, i, a, o, s;
      try {
        let t = {
            nextPage: null,
            lastPage: 0,
            total: 0,
          },
          n = await _request(this.fetch, 'GET', `${this.url}/admin/oauth/clients`, {
            headers: this.headers,
            noResolveJson: !0,
            query: {
              page: e?.page?.toString() ?? '',
              per_page: e?.perPage?.toString() ?? '',
            },
            xform: _noResolveJsonResponse,
          });
        if (n.error) throw n.error;
        let r = await n.json(),
          i = n.headers.get('x-total-count') ?? 0,
          a = n.headers.get('link')?.split(',') ?? [];
        return (
          a.length > 0 &&
            (a.forEach((e) => {
              let n = parseInt(e.split(';')[0].split('=')[1].substring(0, 1)),
                r = JSON.parse(e.split(';')[1].split('=')[1]);
              t[`${r}Page`] = n;
            }),
            (t.total = parseInt(i))),
          {
            data: Object.assign(Object.assign({}, r), t),
            error: null,
          }
        );
      } catch (e) {
        if (isAuthError(e))
          return {
            data: { clients: [] },
            error: e,
          };
        throw e;
      }
    }
    async _createOAuthClient(e) {
      try {
        return await _request(this.fetch, 'POST', `${this.url}/admin/oauth/clients`, {
          body: e,
          headers: this.headers,
          xform: (e) => ({
            data: e,
            error: null,
          }),
        });
      } catch (e) {
        if (isAuthError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
    async _getOAuthClient(e) {
      try {
        return await _request(this.fetch, 'GET', `${this.url}/admin/oauth/clients/${e}`, {
          headers: this.headers,
          xform: (e) => ({
            data: e,
            error: null,
          }),
        });
      } catch (e) {
        if (isAuthError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
    async _updateOAuthClient(e, t) {
      try {
        return await _request(this.fetch, 'PUT', `${this.url}/admin/oauth/clients/${e}`, {
          body: t,
          headers: this.headers,
          xform: (e) => ({
            data: e,
            error: null,
          }),
        });
      } catch (e) {
        if (isAuthError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
    async _deleteOAuthClient(e) {
      try {
        return (
          await _request(this.fetch, 'DELETE', `${this.url}/admin/oauth/clients/${e}`, {
            headers: this.headers,
            noResolveJson: !0,
          }),
          {
            data: null,
            error: null,
          }
        );
      } catch (e) {
        if (isAuthError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
    async _regenerateOAuthClientSecret(e) {
      try {
        return await _request(
          this.fetch,
          'POST',
          `${this.url}/admin/oauth/clients/${e}/regenerate_secret`,
          {
            headers: this.headers,
            xform: (e) => ({
              data: e,
              error: null,
            }),
          },
        );
      } catch (e) {
        if (isAuthError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
    async _listCustomProviders(e) {
      try {
        let t = {};
        return (
          e?.type && (t.type = e.type),
          await _request(this.fetch, 'GET', `${this.url}/admin/custom-providers`, {
            headers: this.headers,
            query: t,
            xform: (e) => {
              var t;
              return {
                data: { providers: e?.providers ?? [] },
                error: null,
              };
            },
          })
        );
      } catch (e) {
        if (isAuthError(e))
          return {
            data: { providers: [] },
            error: e,
          };
        throw e;
      }
    }
    async _createCustomProvider(e) {
      try {
        return await _request(this.fetch, 'POST', `${this.url}/admin/custom-providers`, {
          body: e,
          headers: this.headers,
          xform: (e) => ({
            data: e,
            error: null,
          }),
        });
      } catch (e) {
        if (isAuthError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
    async _getCustomProvider(e) {
      try {
        return await _request(this.fetch, 'GET', `${this.url}/admin/custom-providers/${e}`, {
          headers: this.headers,
          xform: (e) => ({
            data: e,
            error: null,
          }),
        });
      } catch (e) {
        if (isAuthError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
    async _updateCustomProvider(e, t) {
      try {
        return await _request(this.fetch, 'PUT', `${this.url}/admin/custom-providers/${e}`, {
          body: t,
          headers: this.headers,
          xform: (e) => ({
            data: e,
            error: null,
          }),
        });
      } catch (e) {
        if (isAuthError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
    async _deleteCustomProvider(e) {
      try {
        return (
          await _request(this.fetch, 'DELETE', `${this.url}/admin/custom-providers/${e}`, {
            headers: this.headers,
            noResolveJson: !0,
          }),
          {
            data: null,
            error: null,
          }
        );
      } catch (e) {
        if (isAuthError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
    async _adminListPasskeys(e) {
      (assertPasskeyExperimentalEnabled(this.experimental), validateUUID(e.userId));
      try {
        return await _request(this.fetch, 'GET', `${this.url}/admin/users/${e.userId}/passkeys`, {
          headers: this.headers,
          xform: (e) => ({
            data: e,
            error: null,
          }),
        });
      } catch (e) {
        if (isAuthError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
    async _adminDeletePasskey(e) {
      (assertPasskeyExperimentalEnabled(this.experimental),
        validateUUID(e.userId),
        validateUUID(e.passkeyId));
      try {
        return (
          await _request(
            this.fetch,
            'DELETE',
            `${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,
            {
              headers: this.headers,
              noResolveJson: !0,
            },
          ),
          {
            data: null,
            error: null,
          }
        );
      } catch (e) {
        if (isAuthError(e))
          return {
            data: null,
            error: e,
          };
        throw e;
      }
    }
  };
//#endregion
//#region node_modules/@supabase/auth-js/dist/module/lib/local-storage.js
function memoryLocalStorageAdapter(e = {}) {
  return {
    getItem: (t) => e[t] || null,
    setItem: (t, n) => {
      e[t] = n;
    },
    removeItem: (t) => {
      delete e[t];
    },
  };
}
//#endregion
//#region node_modules/@supabase/auth-js/dist/module/lib/locks.js
var internals = {
    debug: !!(
      globalThis &&
      supportsLocalStorage() &&
      globalThis.localStorage &&
      globalThis.localStorage.getItem('supabase.gotrue-js.locks.debug') === 'true'
    ),
  },
  LockAcquireTimeoutError = class extends Error {
    constructor(e) {
      (super(e), (this.isAcquireTimeout = !0));
    }
  };
//#endregion
//#region node_modules/@supabase/auth-js/dist/module/lib/polyfills.js
function polyfillGlobalThis() {
  if (typeof globalThis != 'object')
    try {
      (Object.defineProperty(Object.prototype, '__magic__', {
        get: function () {
          return this;
        },
        configurable: !0,
      }),
        (__magic__.globalThis = __magic__),
        delete Object.prototype.__magic__);
    } catch {
      typeof self < 'u' && (self.globalThis = self);
    }
}
//#endregion
//#region node_modules/@supabase/auth-js/dist/module/lib/web3/ethereum.js
function getAddress(e) {
  if (!/^0x[a-fA-F0-9]{40}$/.test(e)) throw Error(`@supabase/auth-js: Address "${e}" is invalid.`);
  return e.toLowerCase();
}
function fromHex(e) {
  return parseInt(e, 16);
}
function toHex(e) {
  let t = new TextEncoder().encode(e);
  return '0x' + Array.from(t, (e) => e.toString(16).padStart(2, '0')).join('');
}
function createSiweMessage(e) {
  var t;
  let {
    chainId: n,
    domain: r,
    expirationTime: i,
    issuedAt: a = /* @__PURE__ */ new Date(),
    nonce: o,
    notBefore: s,
    requestId: c,
    resources: l,
    scheme: u,
    uri: d,
    version: f,
  } = e;
  if (!Number.isInteger(n))
    throw Error(
      `@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${n}`,
    );
  if (!r)
    throw Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');
  if (o && o.length < 8)
    throw Error(
      `@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${o}`,
    );
  if (!d) throw Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');
  if (f !== '1')
    throw Error(
      `@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${f}`,
    );
  if (e.statement?.includes('\n'))
    throw Error(
      `@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${e.statement}`,
    );
  let p = getAddress(e.address),
    h = `${u ? `${u}://${r}` : r} wants you to sign in with your Ethereum account:\n${p}\n\n${e.statement ? `${e.statement}\n` : ''}`,
    g = `URI: ${d}\nVersion: ${f}\nChain ID: ${n}${o ? `\nNonce: ${o}` : ''}\nIssued At: ${a.toISOString()}`;
  if (
    (i && (g += `\nExpiration Time: ${i.toISOString()}`),
    s && (g += `\nNot Before: ${s.toISOString()}`),
    c && (g += `\nRequest ID: ${c}`),
    l)
  ) {
    let e = '\nResources:';
    for (let t of l) {
      if (!t || typeof t != 'string')
        throw Error(
          `@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${t}`,
        );
      e += `\n- ${t}`;
    }
    g += e;
  }
  return `${h}\n${g}`;
}
//#endregion
//#region node_modules/@supabase/auth-js/dist/module/lib/webauthn.errors.js
var WebAuthnError = class extends Error {
    constructor({ message: e, code: t, cause: n, name: r }) {
      var i;
      (super(e, { cause: n }),
        (this.__isWebAuthnError = !0),
        (this.name = r ?? (n instanceof Error ? n.name : void 0) ?? 'Unknown Error'),
        (this.code = t));
    }
    toJSON() {
      return {
        name: this.name,
        message: this.message,
        code: this.code,
      };
    }
  },
  WebAuthnUnknownError = class extends WebAuthnError {
    constructor(e, t) {
      (super({
        code: 'ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY',
        cause: t,
        message: e,
      }),
        (this.name = 'WebAuthnUnknownError'),
        (this.originalError = t));
    }
  };
function identifyRegistrationError({ error: e, options: t }) {
  var n, r, i;
  let { publicKey: a } = t;
  if (!a) throw Error('options was missing required publicKey property');
  if (e.name === 'AbortError') {
    if (t.signal instanceof AbortSignal)
      return new WebAuthnError({
        message: 'Registration ceremony was sent an abort signal',
        code: 'ERROR_CEREMONY_ABORTED',
        cause: e,
      });
  } else if (e.name === 'ConstraintError') {
    if (a.authenticatorSelection?.requireResidentKey === !0)
      return new WebAuthnError({
        message:
          'Discoverable credentials were required but no available authenticator supported it',
        code: 'ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT',
        cause: e,
      });
    if (t.mediation === 'conditional' && a.authenticatorSelection?.userVerification === 'required')
      return new WebAuthnError({
        message:
          'User verification was required during automatic registration but it could not be performed',
        code: 'ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE',
        cause: e,
      });
    if (a.authenticatorSelection?.userVerification === 'required')
      return new WebAuthnError({
        message: 'User verification was required but no available authenticator supported it',
        code: 'ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT',
        cause: e,
      });
  } else if (e.name === 'InvalidStateError')
    return new WebAuthnError({
      message: 'The authenticator was previously registered',
      code: 'ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED',
      cause: e,
    });
  else if (e.name === 'NotAllowedError')
    return new WebAuthnError({
      message: e.message,
      code: 'ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY',
      cause: e,
    });
  else if (e.name === 'NotSupportedError')
    return a.pubKeyCredParams.filter((e) => e.type === 'public-key').length === 0
      ? new WebAuthnError({
          message: 'No entry in pubKeyCredParams was of type "public-key"',
          code: 'ERROR_MALFORMED_PUBKEYCREDPARAMS',
          cause: e,
        })
      : new WebAuthnError({
          message:
            'No available authenticator supported any of the specified pubKeyCredParams algorithms',
          code: 'ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG',
          cause: e,
        });
  else if (e.name === 'SecurityError') {
    let t = window.location.hostname;
    if (!isValidDomain(t))
      return new WebAuthnError({
        message: `${window.location.hostname} is an invalid domain`,
        code: 'ERROR_INVALID_DOMAIN',
        cause: e,
      });
    if (a.rp.id !== t)
      return new WebAuthnError({
        message: `The RP ID "${a.rp.id}" is invalid for this domain`,
        code: 'ERROR_INVALID_RP_ID',
        cause: e,
      });
  } else if (e.name === 'TypeError') {
    if (a.user.id.byteLength < 1 || a.user.id.byteLength > 64)
      return new WebAuthnError({
        message: 'User ID was not between 1 and 64 characters',
        code: 'ERROR_INVALID_USER_ID_LENGTH',
        cause: e,
      });
  } else if (e.name === 'UnknownError')
    return new WebAuthnError({
      message:
        'The authenticator was unable to process the specified options, or could not create a new credential',
      code: 'ERROR_AUTHENTICATOR_GENERAL_ERROR',
      cause: e,
    });
  return new WebAuthnError({
    message: 'a Non-Webauthn related error has occurred',
    code: 'ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY',
    cause: e,
  });
}
function identifyAuthenticationError({ error: e, options: t }) {
  let { publicKey: n } = t;
  if (!n) throw Error('options was missing required publicKey property');
  if (e.name === 'AbortError') {
    if (t.signal instanceof AbortSignal)
      return new WebAuthnError({
        message: 'Authentication ceremony was sent an abort signal',
        code: 'ERROR_CEREMONY_ABORTED',
        cause: e,
      });
  } else if (e.name === 'NotAllowedError')
    return new WebAuthnError({
      message: e.message,
      code: 'ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY',
      cause: e,
    });
  else if (e.name === 'SecurityError') {
    let t = window.location.hostname;
    if (!isValidDomain(t))
      return new WebAuthnError({
        message: `${window.location.hostname} is an invalid domain`,
        code: 'ERROR_INVALID_DOMAIN',
        cause: e,
      });
    if (n.rpId !== t)
      return new WebAuthnError({
        message: `The RP ID "${n.rpId}" is invalid for this domain`,
        code: 'ERROR_INVALID_RP_ID',
        cause: e,
      });
  } else if (e.name === 'UnknownError')
    return new WebAuthnError({
      message:
        'The authenticator was unable to process the specified options, or could not create a new assertion signature',
      code: 'ERROR_AUTHENTICATOR_GENERAL_ERROR',
      cause: e,
    });
  return new WebAuthnError({
    message: 'a Non-Webauthn related error has occurred',
    code: 'ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY',
    cause: e,
  });
}
//#endregion
//#region node_modules/@supabase/auth-js/dist/module/lib/webauthn.js
var WebAuthnAbortService = class {
    createNewAbortSignal() {
      if (this.controller) {
        let e = /* @__PURE__ */ Error('Cancelling existing WebAuthn API call for new one');
        ((e.name = 'AbortError'), this.controller.abort(e));
      }
      let e = new AbortController();
      return ((this.controller = e), e.signal);
    }
    cancelCeremony() {
      if (this.controller) {
        let e = /* @__PURE__ */ Error('Manually cancelling existing WebAuthn API call');
        ((e.name = 'AbortError'), this.controller.abort(e), (this.controller = void 0));
      }
    }
  },
  webAuthnAbortService = new WebAuthnAbortService();
function deserializeCredentialCreationOptions(e) {
  if (!e) throw Error('Credential creation options are required');
  if (
    typeof PublicKeyCredential < 'u' &&
    'parseCreationOptionsFromJSON' in PublicKeyCredential &&
    typeof PublicKeyCredential.parseCreationOptionsFromJSON == 'function'
  )
    return PublicKeyCredential.parseCreationOptionsFromJSON(e);
  let { challenge: t, user: n, excludeCredentials: r } = e,
    i = __rest(e, ['challenge', 'user', 'excludeCredentials']),
    a = base64UrlToUint8Array(t).buffer,
    o = Object.assign(Object.assign({}, n), { id: base64UrlToUint8Array(n.id).buffer }),
    s = Object.assign(Object.assign({}, i), {
      challenge: a,
      user: o,
    });
  if (r && r.length > 0) {
    s.excludeCredentials = Array(r.length);
    for (let e = 0; e < r.length; e++) {
      let t = r[e];
      s.excludeCredentials[e] = Object.assign(Object.assign({}, t), {
        id: base64UrlToUint8Array(t.id).buffer,
        type: t.type || 'public-key',
        transports: t.transports,
      });
    }
  }
  return s;
}
function deserializeCredentialRequestOptions(e) {
  if (!e) throw Error('Credential request options are required');
  if (
    typeof PublicKeyCredential < 'u' &&
    'parseRequestOptionsFromJSON' in PublicKeyCredential &&
    typeof PublicKeyCredential.parseRequestOptionsFromJSON == 'function'
  )
    return PublicKeyCredential.parseRequestOptionsFromJSON(e);
  let { challenge: t, allowCredentials: n } = e,
    r = __rest(e, ['challenge', 'allowCredentials']),
    i = base64UrlToUint8Array(t).buffer,
    a = Object.assign(Object.assign({}, r), { challenge: i });
  if (n && n.length > 0) {
    a.allowCredentials = Array(n.length);
    for (let e = 0; e < n.length; e++) {
      let t = n[e];
      a.allowCredentials[e] = Object.assign(Object.assign({}, t), {
        id: base64UrlToUint8Array(t.id).buffer,
        type: t.type || 'public-key',
        transports: t.transports,
      });
    }
  }
  return a;
}
function serializeCredentialCreationResponse(e) {
  var t;
  if ('toJSON' in e && typeof e.toJSON == 'function') return e.toJSON();
  let n = e;
  return {
    id: e.id,
    rawId: e.id,
    response: {
      attestationObject: bytesToBase64URL(new Uint8Array(e.response.attestationObject)),
      clientDataJSON: bytesToBase64URL(new Uint8Array(e.response.clientDataJSON)),
    },
    type: 'public-key',
    clientExtensionResults: e.getClientExtensionResults(),
    authenticatorAttachment: n.authenticatorAttachment ?? void 0,
  };
}
function serializeCredentialRequestResponse(e) {
  var t;
  if ('toJSON' in e && typeof e.toJSON == 'function') return e.toJSON();
  let n = e,
    r = e.getClientExtensionResults(),
    i = e.response;
  return {
    id: e.id,
    rawId: e.id,
    response: {
      authenticatorData: bytesToBase64URL(new Uint8Array(i.authenticatorData)),
      clientDataJSON: bytesToBase64URL(new Uint8Array(i.clientDataJSON)),
      signature: bytesToBase64URL(new Uint8Array(i.signature)),
      userHandle: i.userHandle ? bytesToBase64URL(new Uint8Array(i.userHandle)) : void 0,
    },
    type: 'public-key',
    clientExtensionResults: r,
    authenticatorAttachment: n.authenticatorAttachment ?? void 0,
  };
}
function isValidDomain(e) {
  return e === 'localhost' || /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(e);
}
function browserSupportsWebAuthn() {
  var e, t;
  return !!(
    isBrowser() &&
    'PublicKeyCredential' in window &&
    window.PublicKeyCredential &&
    'credentials' in navigator &&
    typeof (navigator == null ? void 0 : navigator.credentials)?.create == 'function' &&
    typeof (navigator == null ? void 0 : navigator.credentials)?.get == 'function'
  );
}
async function createCredential(e) {
  try {
    let t = await navigator.credentials.create(e);
    return t
      ? t instanceof PublicKeyCredential
        ? {
            data: t,
            error: null,
          }
        : {
            data: null,
            error: new WebAuthnUnknownError('Browser returned unexpected credential type', t),
          }
      : {
          data: null,
          error: new WebAuthnUnknownError('Empty credential response', t),
        };
  } catch (t) {
    return {
      data: null,
      error: identifyRegistrationError({
        error: t,
        options: e,
      }),
    };
  }
}
async function getCredential(e) {
  try {
    let t = await navigator.credentials.get(e);
    return t
      ? t instanceof PublicKeyCredential
        ? {
            data: t,
            error: null,
          }
        : {
            data: null,
            error: new WebAuthnUnknownError('Browser returned unexpected credential type', t),
          }
      : {
          data: null,
          error: new WebAuthnUnknownError('Empty credential response', t),
        };
  } catch (t) {
    return {
      data: null,
      error: identifyAuthenticationError({
        error: t,
        options: e,
      }),
    };
  }
}
var DEFAULT_CREATION_OPTIONS = {
    hints: ['security-key'],
    authenticatorSelection: {
      authenticatorAttachment: 'cross-platform',
      requireResidentKey: !1,
      userVerification: 'preferred',
      residentKey: 'discouraged',
    },
    attestation: 'direct',
  },
  DEFAULT_REQUEST_OPTIONS = {
    userVerification: 'preferred',
    hints: ['security-key'],
    attestation: 'direct',
  };
function deepMerge(...e) {
  let t = (e) => typeof e == 'object' && !!e && !Array.isArray(e),
    n = (e) => e instanceof ArrayBuffer || ArrayBuffer.isView(e),
    r = {};
  for (let i of e)
    if (i)
      for (let e in i) {
        let a = i[e];
        if (a !== void 0) {
          if (Array.isArray(a)) r[e] = a;
          else if (n(a)) r[e] = a;
          else if (t(a)) {
            let n = r[e];
            r[e] = t(n) ? deepMerge(n, a) : deepMerge(a);
          } else r[e] = a;
        }
      }
  return r;
}
function mergeCredentialCreationOptions(e, t) {
  return deepMerge(DEFAULT_CREATION_OPTIONS, e, t || {});
}
function mergeCredentialRequestOptions(e, t) {
  return deepMerge(DEFAULT_REQUEST_OPTIONS, e, t || {});
}
var WebAuthnApi = class {
  constructor(e) {
    ((this.client = e),
      (this.enroll = this._enroll.bind(this)),
      (this.challenge = this._challenge.bind(this)),
      (this.verify = this._verify.bind(this)),
      (this.authenticate = this._authenticate.bind(this)),
      (this.register = this._register.bind(this)));
  }
  async _enroll(e) {
    return this.client.mfa.enroll(Object.assign(Object.assign({}, e), { factorType: 'webauthn' }));
  }
  async _challenge({ factorId: e, webauthn: t, friendlyName: n, signal: r }, i) {
    var a;
    try {
      let { data: a, error: o } = await this.client.mfa.challenge({
        factorId: e,
        webauthn: t,
      });
      if (!a)
        return {
          data: null,
          error: o,
        };
      let s = r ?? webAuthnAbortService.createNewAbortSignal();
      if (a.webauthn.type === 'create') {
        let { user: e } = a.webauthn.credential_options.publicKey;
        if (!e.name) {
          let t = n;
          if (t) e.name = `${e.id}:${t}`;
          else {
            let t = (await this.client.getUser()).data.user,
              n = t?.user_metadata?.name || t?.email || t?.id || 'User';
            e.name = `${e.id}:${n}`;
          }
        }
        e.displayName ||= e.name;
      }
      switch (a.webauthn.type) {
        case 'create': {
          let { data: t, error: n } = await createCredential({
            publicKey: mergeCredentialCreationOptions(
              a.webauthn.credential_options.publicKey,
              i?.create,
            ),
            signal: s,
          });
          return t
            ? {
                data: {
                  factorId: e,
                  challengeId: a.id,
                  webauthn: {
                    type: a.webauthn.type,
                    credential_response: t,
                  },
                },
                error: null,
              }
            : {
                data: null,
                error: n,
              };
        }
        case 'request': {
          let t = mergeCredentialRequestOptions(
              a.webauthn.credential_options.publicKey,
              i?.request,
            ),
            { data: n, error: r } = await getCredential(
              Object.assign(Object.assign({}, a.webauthn.credential_options), {
                publicKey: t,
                signal: s,
              }),
            );
          return n
            ? {
                data: {
                  factorId: e,
                  challengeId: a.id,
                  webauthn: {
                    type: a.webauthn.type,
                    credential_response: n,
                  },
                },
                error: null,
              }
            : {
                data: null,
                error: r,
              };
        }
      }
    } catch (e) {
      return isAuthError(e)
        ? {
            data: null,
            error: e,
          }
        : {
            data: null,
            error: new AuthUnknownError('Unexpected error in challenge', e),
          };
    }
  }
  async _verify({ challengeId: e, factorId: t, webauthn: n }) {
    return this.client.mfa.verify({
      factorId: t,
      challengeId: e,
      webauthn: n,
    });
  }
  async _authenticate(
    {
      factorId: e,
      webauthn: {
        rpId: t = typeof window < 'u' ? window.location.hostname : void 0,
        rpOrigins: n = typeof window < 'u' ? [window.location.origin] : void 0,
        signal: r,
      } = {},
    },
    i,
  ) {
    if (!t)
      return {
        data: null,
        error: new AuthError('rpId is required for WebAuthn authentication'),
      };
    try {
      if (!browserSupportsWebAuthn())
        return {
          data: null,
          error: new AuthUnknownError('Browser does not support WebAuthn', null),
        };
      let { data: a, error: o } = await this.challenge(
        {
          factorId: e,
          webauthn: {
            rpId: t,
            rpOrigins: n,
          },
          signal: r,
        },
        { request: i },
      );
      if (!a)
        return {
          data: null,
          error: o,
        };
      let { webauthn: s } = a;
      return this._verify({
        factorId: e,
        challengeId: a.challengeId,
        webauthn: {
          type: s.type,
          rpId: t,
          rpOrigins: n,
          credential_response: s.credential_response,
        },
      });
    } catch (e) {
      return isAuthError(e)
        ? {
            data: null,
            error: e,
          }
        : {
            data: null,
            error: new AuthUnknownError('Unexpected error in authenticate', e),
          };
    }
  }
  async _register(
    {
      friendlyName: e,
      webauthn: {
        rpId: t = typeof window < 'u' ? window.location.hostname : void 0,
        rpOrigins: n = typeof window < 'u' ? [window.location.origin] : void 0,
        signal: r,
      } = {},
    },
    i,
  ) {
    if (!t)
      return {
        data: null,
        error: new AuthError('rpId is required for WebAuthn registration'),
      };
    try {
      if (!browserSupportsWebAuthn())
        return {
          data: null,
          error: new AuthUnknownError('Browser does not support WebAuthn', null),
        };
      let { data: a, error: o } = await this._enroll({ friendlyName: e });
      if (!a)
        return (
          await this.client.mfa
            .listFactors()
            .then((t) => {
              var n;
              return t.data?.all.find(
                (t) =>
                  t.factor_type === 'webauthn' &&
                  t.friendly_name === e &&
                  t.status !== 'unverified',
              );
            })
            .then((e) => (e ? this.client.mfa.unenroll({ factorId: e?.id }) : void 0)),
          {
            data: null,
            error: o,
          }
        );
      let { data: s, error: c } = await this._challenge(
        {
          factorId: a.id,
          friendlyName: a.friendly_name,
          webauthn: {
            rpId: t,
            rpOrigins: n,
          },
          signal: r,
        },
        { create: i },
      );
      return s
        ? this._verify({
            factorId: a.id,
            challengeId: s.challengeId,
            webauthn: {
              rpId: t,
              rpOrigins: n,
              type: s.webauthn.type,
              credential_response: s.webauthn.credential_response,
            },
          })
        : {
            data: null,
            error: c,
          };
    } catch (e) {
      return isAuthError(e)
        ? {
            data: null,
            error: e,
          }
        : {
            data: null,
            error: new AuthUnknownError('Unexpected error in register', e),
          };
    }
  }
};
//#endregion
//#region node_modules/@supabase/auth-js/dist/module/GoTrueClient.js
polyfillGlobalThis();
var DEFAULT_OPTIONS = {
    url: GOTRUE_URL,
    storageKey: STORAGE_KEY,
    autoRefreshToken: !0,
    persistSession: !0,
    detectSessionInUrl: !0,
    headers: DEFAULT_HEADERS,
    flowType: 'implicit',
    debug: !1,
    hasCustomAuthorizationHeader: !1,
    throwOnError: !1,
    lockAcquireTimeout: 5e3,
    skipAutoInitialize: !1,
    experimental: {},
  },
  GLOBAL_JWKS = {},
  GoTrueClient = class e {
    get jwks() {
      var e, t;
      return GLOBAL_JWKS[this.storageKey]?.jwks ?? { keys: [] };
    }
    set jwks(e) {
      GLOBAL_JWKS[this.storageKey] = Object.assign(
        Object.assign({}, GLOBAL_JWKS[this.storageKey]),
        { jwks: e },
      );
    }
    get jwks_cached_at() {
      var e, t;
      return GLOBAL_JWKS[this.storageKey]?.cachedAt ?? -(2 ** 53 - 1);
    }
    set jwks_cached_at(e) {
      GLOBAL_JWKS[this.storageKey] = Object.assign(
        Object.assign({}, GLOBAL_JWKS[this.storageKey]),
        { cachedAt: e },
      );
    }
    constructor(t) {
      var n, r, i;
      ((this.userStorage = null),
        (this.memoryStorage = null),
        (this.stateChangeEmitters = /* @__PURE__ */ new Map()),
        (this.autoRefreshTicker = null),
        (this.autoRefreshTickTimeout = null),
        (this.visibilityChangedCallback = null),
        (this.refreshingDeferred = null),
        (this.lastRefreshFailure = null),
        (this._sessionRemovalEpoch = 0),
        (this.initializePromise = null),
        (this._pendingInitNotifications = null),
        (this.detectSessionInUrl = !0),
        (this.hasCustomAuthorizationHeader = !1),
        (this.suppressGetSessionWarning = !1),
        (this.lock = null),
        (this.lockAcquired = !1),
        (this.pendingInLock = []),
        (this.broadcastChannel = null),
        (this.logger = console.log));
      let a = Object.assign(Object.assign({}, DEFAULT_OPTIONS), t);
      if (
        ((this.storageKey = a.storageKey),
        (this.instanceID = e.nextInstanceID[this.storageKey] ?? 0),
        (e.nextInstanceID[this.storageKey] = this.instanceID + 1),
        (this.logDebugMessages = !!a.debug),
        typeof a.debug == 'function' && (this.logger = a.debug),
        this.instanceID > 0 && isBrowser())
      ) {
        let e = `${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;
        (console.warn(e), this.logDebugMessages && console.trace(e));
      }
      if (
        ((this.persistSession = a.persistSession),
        (this.autoRefreshToken = a.autoRefreshToken),
        (this.experimental = a.experimental ?? {}),
        (this.admin = new GoTrueAdminApi({
          url: a.url,
          headers: a.headers,
          fetch: a.fetch,
          experimental: this.experimental,
        })),
        (this.url = a.url),
        (this.headers = a.headers),
        (this.fetch = resolveFetch$1(a.fetch)),
        (this.detectSessionInUrl = a.detectSessionInUrl),
        (this.flowType = a.flowType),
        (this.hasCustomAuthorizationHeader = a.hasCustomAuthorizationHeader),
        (this.throwOnError = a.throwOnError),
        (this.lockAcquireTimeout = a.lockAcquireTimeout),
        a.lock != null && (this.lock = a.lock),
        this.jwks || ((this.jwks = { keys: [] }), (this.jwks_cached_at = -(2 ** 53 - 1))),
        (this.mfa = {
          verify: this._verify.bind(this),
          enroll: this._enroll.bind(this),
          unenroll: this._unenroll.bind(this),
          challenge: this._challenge.bind(this),
          listFactors: this._listFactors.bind(this),
          challengeAndVerify: this._challengeAndVerify.bind(this),
          getAuthenticatorAssuranceLevel: this._getAuthenticatorAssuranceLevel.bind(this),
          webauthn: new WebAuthnApi(this),
        }),
        (this.oauth = {
          getAuthorizationDetails: this._getAuthorizationDetails.bind(this),
          approveAuthorization: this._approveAuthorization.bind(this),
          denyAuthorization: this._denyAuthorization.bind(this),
          listGrants: this._listOAuthGrants.bind(this),
          revokeGrant: this._revokeOAuthGrant.bind(this),
        }),
        (this.passkey = {
          startRegistration: this._startPasskeyRegistration.bind(this),
          verifyRegistration: this._verifyPasskeyRegistration.bind(this),
          startAuthentication: this._startPasskeyAuthentication.bind(this),
          verifyAuthentication: this._verifyPasskeyAuthentication.bind(this),
          list: this._listPasskeys.bind(this),
          update: this._updatePasskey.bind(this),
          delete: this._deletePasskey.bind(this),
        }),
        this.persistSession
          ? (a.storage
              ? (this.storage = a.storage)
              : supportsLocalStorage()
                ? (this.storage = globalThis.localStorage)
                : ((this.memoryStorage = {}),
                  (this.storage = memoryLocalStorageAdapter(this.memoryStorage))),
            a.userStorage && (this.userStorage = a.userStorage))
          : ((this.memoryStorage = {}),
            (this.storage = memoryLocalStorageAdapter(this.memoryStorage))),
        isBrowser() && globalThis.BroadcastChannel && this.persistSession && this.storageKey)
      ) {
        try {
          this.broadcastChannel = new globalThis.BroadcastChannel(this.storageKey);
        } catch (e) {
          console.error(
            'Failed to create a new BroadcastChannel, multi-tab state changes will not be available',
            e,
          );
        }
        (i = this.broadcastChannel) == null ||
          i.addEventListener('message', async (e) => {
            (this._debug('received broadcast notification from other tab or client', e),
              (e.data.event === 'TOKEN_REFRESHED' || e.data.event === 'SIGNED_IN') &&
                (this.lastRefreshFailure = null));
            try {
              await this._notifyAllSubscribers(e.data.event, e.data.session, !1);
            } catch (e) {
              this._debug('#broadcastChannel', 'error', e);
            }
          });
      }
      a.skipAutoInitialize ||
        this.initialize().catch((e) => {
          this._debug('#initialize()', 'error', e);
        });
    }
    isThrowOnErrorEnabled() {
      return this.throwOnError;
    }
    _returnResult(e) {
      if (this.throwOnError && e && e.error) throw e.error;
      return e;
    }
    _logPrefix() {
      return `GoTrueClient@${this.storageKey}:${this.instanceID} (${version$1}) ${/* @__PURE__ */ new Date().toISOString()}`;
    }
    _debug(...e) {
      return (this.logDebugMessages && this.logger(this._logPrefix(), ...e), this);
    }
    async initialize() {
      var e;
      if (this.initializePromise) return await this.initializePromise;
      ((this._pendingInitNotifications = []),
        (this.initializePromise = (async () =>
          this.lock == null
            ? await this._initialize()
            : await this._acquireLock(
                this.lockAcquireTimeout,
                async () => await this._initialize(),
              ))()));
      let t = await this.initializePromise,
        n = this._pendingInitNotifications ?? [];
      this._pendingInitNotifications = null;
      for (let e of n) await this._notifyAllSubscribers(e.event, e.session, e.broadcast);
      return t;
    }
    async _initialize() {
      var e;
      try {
        let e = {},
          t = 'none';
        if (
          (isBrowser() &&
            ((e = parseParametersFromURL(window.location.href)),
            this._isImplicitGrantCallback(e)
              ? (t = 'implicit')
              : (await this._isPKCECallback(e)) && (t = 'pkce')),
          isBrowser() && this.detectSessionInUrl && t !== 'none')
        ) {
          let { data: n, error: r } = await this._getSessionFromURL(e, t);
          if (r) {
            if (
              (this._debug('#_initialize()', 'error detecting session from URL', r),
              isAuthImplicitGrantRedirectError(r))
            ) {
              let e = r.details?.code;
              if (
                e === 'identity_already_exists' ||
                e === 'identity_not_found' ||
                e === 'single_identity_not_deletable'
              )
                return { error: r };
            }
            return { error: r };
          }
          let { session: i, redirectType: a } = n;
          return (
            this._debug('#_initialize()', 'detected session in URL', i, 'redirect type', a),
            await this._saveSession(i),
            setTimeout(async () => {
              a === 'recovery'
                ? await this._notifyAllSubscribers('PASSWORD_RECOVERY', i)
                : await this._notifyAllSubscribers('SIGNED_IN', i);
            }, 0),
            { error: null }
          );
        }
        return (await this._recoverAndRefresh(), { error: null });
      } catch (e) {
        return isAuthError(e)
          ? this._returnResult({ error: e })
          : this._returnResult({
              error: new AuthUnknownError('Unexpected error during initialization', e),
            });
      } finally {
        (await this._handleVisibilityChange(), this._debug('#_initialize()', 'end'));
      }
    }
    async signInAnonymously(e) {
      var t, n, r;
      try {
        let { data: t, error: n } = await _request(this.fetch, 'POST', `${this.url}/signup`, {
          headers: this.headers,
          body: {
            data: e?.options?.data ?? {},
            gotrue_meta_security: { captcha_token: e?.options?.captchaToken },
          },
          xform: _sessionResponse,
        });
        if (n || !t)
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: n,
          });
        let r = t.session,
          i = t.user;
        return (
          t.session &&
            (await this._saveSession(t.session), await this._notifyAllSubscribers('SIGNED_IN', r)),
          this._returnResult({
            data: {
              user: i,
              session: r,
            },
            error: null,
          })
        );
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        throw e;
      }
    }
    async signUp(e) {
      var t, n, r;
      let i = null;
      try {
        let t;
        if ('email' in e) {
          let { email: n, password: r, options: a } = e,
            o = null,
            s = null;
          (this.flowType === 'pkce' && ([o, s, i] = await this._getCodeChallengeAndMethod()),
            (t = await _request(this.fetch, 'POST', `${this.url}/signup`, {
              headers: this.headers,
              redirectTo: this._maybeAppendFlowIdToRedirect(a?.emailRedirectTo, i),
              body: {
                email: n,
                password: r,
                data: a?.data ?? {},
                gotrue_meta_security: { captcha_token: a?.captchaToken },
                code_challenge: o,
                code_challenge_method: s,
              },
              xform: _sessionResponse,
            })));
        } else if ('phone' in e) {
          let { phone: n, password: r, options: i } = e;
          t = await _request(this.fetch, 'POST', `${this.url}/signup`, {
            headers: this.headers,
            body: {
              phone: n,
              password: r,
              data: i?.data ?? {},
              channel: i?.channel ?? 'sms',
              gotrue_meta_security: { captcha_token: i?.captchaToken },
            },
            xform: _sessionResponse,
          });
        } else
          throw new AuthInvalidCredentialsError(
            'You must provide either an email or phone number and a password',
          );
        let { data: n, error: r } = t;
        if (r || !n)
          return (
            await removePKCEVerifier(this.storage, this.storageKey, i),
            this._returnResult({
              data: {
                user: null,
                session: null,
              },
              error: r,
            })
          );
        let a = n.session,
          o = n.user;
        return (
          n.session &&
            (await this._saveSession(n.session), await this._notifyAllSubscribers('SIGNED_IN', a)),
          this._returnResult({
            data: {
              user: o,
              session: a,
            },
            error: null,
          })
        );
      } catch (e) {
        if ((await removePKCEVerifier(this.storage, this.storageKey, i), isAuthError(e)))
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        throw e;
      }
    }
    async signInWithPassword(e) {
      try {
        let t;
        if ('email' in e) {
          let { email: n, password: r, options: i } = e;
          t = await _request(this.fetch, 'POST', `${this.url}/token?grant_type=password`, {
            headers: this.headers,
            body: {
              email: n,
              password: r,
              gotrue_meta_security: { captcha_token: i?.captchaToken },
            },
            xform: _sessionResponsePassword,
          });
        } else if ('phone' in e) {
          let { phone: n, password: r, options: i } = e;
          t = await _request(this.fetch, 'POST', `${this.url}/token?grant_type=password`, {
            headers: this.headers,
            body: {
              phone: n,
              password: r,
              gotrue_meta_security: { captcha_token: i?.captchaToken },
            },
            xform: _sessionResponsePassword,
          });
        } else
          throw new AuthInvalidCredentialsError(
            'You must provide either an email or phone number and a password',
          );
        let { data: n, error: r } = t;
        if (r)
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: r,
          });
        if (!n || !n.session || !n.user) {
          let e = new AuthInvalidTokenResponseError();
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        }
        return (
          n.session &&
            (await this._saveSession(n.session),
            await this._notifyAllSubscribers('SIGNED_IN', n.session)),
          this._returnResult({
            data: Object.assign(
              {
                user: n.user,
                session: n.session,
              },
              n.weak_password ? { weakPassword: n.weak_password } : null,
            ),
            error: r,
          })
        );
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        throw e;
      }
    }
    async signInWithOAuth(e) {
      var t, n, r, i;
      return await this._handleProviderSignIn(e.provider, {
        redirectTo: e.options?.redirectTo,
        scopes: e.options?.scopes,
        queryParams: e.options?.queryParams,
        skipBrowserRedirect: e.options?.skipBrowserRedirect,
      });
    }
    async exchangeCodeForSession(e, t) {
      return (
        await this.initializePromise,
        this.lock == null
          ? this._exchangeCodeForSession(e, t)
          : this._acquireLock(this.lockAcquireTimeout, async () =>
              this._exchangeCodeForSession(e, t),
            )
      );
    }
    async signInWithWeb3(e) {
      let { chain: t } = e;
      switch (t) {
        case 'ethereum':
          return await this.signInWithEthereum(e);
        case 'solana':
          return await this.signInWithSolana(e);
        default:
          throw Error(`@supabase/auth-js: Unsupported chain "${t}"`);
      }
    }
    async signInWithEthereum(e) {
      var t, n, r, i, a, o, s, c, l, u, d;
      let f, p;
      if ('message' in e) ((f = e.message), (p = e.signature));
      else {
        let { chain: t, wallet: n, statement: r, options: i } = e,
          a;
        if (!isBrowser()) {
          if (typeof n != 'object' || !i?.url)
            throw Error(
              '@supabase/auth-js: Both wallet and url must be specified in non-browser environments.',
            );
          a = n;
        } else if (typeof n == 'object') a = n;
        else {
          let e = window;
          if (
            'ethereum' in e &&
            typeof e.ethereum == 'object' &&
            'request' in e.ethereum &&
            typeof e.ethereum.request == 'function'
          )
            a = e.ethereum;
          else
            throw Error(
              "@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.",
            );
        }
        let o = new URL(i?.url ?? window.location.href),
          s = await a
            .request({ method: 'eth_requestAccounts' })
            .then((e) => e)
            .catch(() => {
              throw Error(
                '@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid',
              );
            });
        if (!s || s.length === 0)
          throw Error(
            '@supabase/auth-js: No accounts available. Please ensure the wallet is connected.',
          );
        let c = getAddress(s[0]),
          l = i?.signInWithEthereum?.chainId;
        ((l ||= fromHex(await a.request({ method: 'eth_chainId' }))),
          (f = createSiweMessage({
            domain: o.host,
            address: c,
            statement: r,
            uri: o.href,
            version: '1',
            chainId: l,
            nonce: i?.signInWithEthereum?.nonce,
            issuedAt: i?.signInWithEthereum?.issuedAt ?? /* @__PURE__ */ new Date(),
            expirationTime: i?.signInWithEthereum?.expirationTime,
            notBefore: i?.signInWithEthereum?.notBefore,
            requestId: i?.signInWithEthereum?.requestId,
            resources: i?.signInWithEthereum?.resources,
          })),
          (p = await a.request({
            method: 'personal_sign',
            params: [toHex(f), c],
          })));
      }
      try {
        let { data: t, error: n } = await _request(
          this.fetch,
          'POST',
          `${this.url}/token?grant_type=web3`,
          {
            headers: this.headers,
            body: Object.assign(
              {
                chain: 'ethereum',
                message: f,
                signature: p,
              },
              e.options?.captchaToken
                ? { gotrue_meta_security: { captcha_token: e.options?.captchaToken } }
                : null,
            ),
            xform: _sessionResponse,
          },
        );
        if (n) throw n;
        if (!t || !t.session || !t.user) {
          let e = new AuthInvalidTokenResponseError();
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        }
        return (
          t.session &&
            (await this._saveSession(t.session),
            await this._notifyAllSubscribers('SIGNED_IN', t.session)),
          this._returnResult({
            data: Object.assign({}, t),
            error: n,
          })
        );
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        throw e;
      }
    }
    async signInWithSolana(e) {
      var t, n, r, i, a, o, s, c, l, u, d, f;
      let p, h;
      if ('message' in e) ((p = e.message), (h = e.signature));
      else {
        let { chain: t, wallet: n, statement: r, options: i } = e,
          a;
        if (!isBrowser()) {
          if (typeof n != 'object' || !i?.url)
            throw Error(
              '@supabase/auth-js: Both wallet and url must be specified in non-browser environments.',
            );
          a = n;
        } else if (typeof n == 'object') a = n;
        else {
          let e = window;
          if (
            'solana' in e &&
            typeof e.solana == 'object' &&
            (('signIn' in e.solana && typeof e.solana.signIn == 'function') ||
              ('signMessage' in e.solana && typeof e.solana.signMessage == 'function'))
          )
            a = e.solana;
          else
            throw Error(
              "@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.",
            );
        }
        let o = new URL(i?.url ?? window.location.href);
        if ('signIn' in a && a.signIn) {
          let e = await a.signIn(
              Object.assign(
                Object.assign(
                  Object.assign(
                    { issuedAt: /* @__PURE__ */ new Date().toISOString() },
                    i?.signInWithSolana,
                  ),
                  {
                    version: '1',
                    domain: o.host,
                    uri: o.href,
                  },
                ),
                r ? { statement: r } : null,
              ),
            ),
            t;
          if (Array.isArray(e) && e[0] && typeof e[0] == 'object') t = e[0];
          else if (e && typeof e == 'object' && 'signedMessage' in e && 'signature' in e) t = e;
          else throw Error('@supabase/auth-js: Wallet method signIn() returned unrecognized value');
          if (
            'signedMessage' in t &&
            'signature' in t &&
            (typeof t.signedMessage == 'string' || t.signedMessage instanceof Uint8Array) &&
            t.signature instanceof Uint8Array
          )
            ((p =
              typeof t.signedMessage == 'string'
                ? t.signedMessage
                : new TextDecoder().decode(t.signedMessage)),
              (h = t.signature));
          else
            throw Error(
              '@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields',
            );
        } else {
          if (
            !('signMessage' in a) ||
            typeof a.signMessage != 'function' ||
            !('publicKey' in a) ||
            typeof a != 'object' ||
            !a.publicKey ||
            !('toBase58' in a.publicKey) ||
            typeof a.publicKey.toBase58 != 'function'
          )
            throw Error(
              '@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API',
            );
          p = [
            `${o.host} wants you to sign in with your Solana account:`,
            a.publicKey.toBase58(),
            ...(r ? ['', r, ''] : ['']),
            'Version: 1',
            `URI: ${o.href}`,
            `Issued At: ${i?.signInWithSolana?.issuedAt ?? /* @__PURE__ */ new Date().toISOString()}`,
            ...(i?.signInWithSolana?.notBefore
              ? [`Not Before: ${i.signInWithSolana.notBefore}`]
              : []),
            ...(i?.signInWithSolana?.expirationTime
              ? [`Expiration Time: ${i.signInWithSolana.expirationTime}`]
              : []),
            ...(i?.signInWithSolana?.chainId ? [`Chain ID: ${i.signInWithSolana.chainId}`] : []),
            ...(i?.signInWithSolana?.nonce ? [`Nonce: ${i.signInWithSolana.nonce}`] : []),
            ...(i?.signInWithSolana?.requestId
              ? [`Request ID: ${i.signInWithSolana.requestId}`]
              : []),
            ...(i?.signInWithSolana?.resources?.length
              ? ['Resources', ...i.signInWithSolana.resources.map((e) => `- ${e}`)]
              : []),
          ].join('\n');
          let e = await a.signMessage(new TextEncoder().encode(p), 'utf8');
          if (!e || !(e instanceof Uint8Array))
            throw Error('@supabase/auth-js: Wallet signMessage() API returned an recognized value');
          h = e;
        }
      }
      try {
        let { data: t, error: n } = await _request(
          this.fetch,
          'POST',
          `${this.url}/token?grant_type=web3`,
          {
            headers: this.headers,
            body: Object.assign(
              {
                chain: 'solana',
                message: p,
                signature: bytesToBase64URL(h),
              },
              e.options?.captchaToken
                ? { gotrue_meta_security: { captcha_token: e.options?.captchaToken } }
                : null,
            ),
            xform: _sessionResponse,
          },
        );
        if (n) throw n;
        if (!t || !t.session || !t.user) {
          let e = new AuthInvalidTokenResponseError();
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        }
        return (
          t.session &&
            (await this._saveSession(t.session),
            await this._notifyAllSubscribers('SIGNED_IN', t.session)),
          this._returnResult({
            data: Object.assign({}, t),
            error: n,
          })
        );
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        throw e;
      }
    }
    async _exchangeCodeForSession(e, t) {
      let n = t?.flowId != null,
        r = n
          ? validatePKCEFlowId(t?.flowId)
          : isBrowser()
            ? validatePKCEFlowId(parseParametersFromURL(window.location.href)[PKCE_FLOW_ID_PARAM])
            : null;
      n &&
        !r &&
        this._debug(
          '#_exchangeCodeForSession()',
          'provided flowId is not a valid flow id',
          t?.flowId,
        );
      let { verifier: i, flowId: a } =
          n && !r
            ? {
                verifier: null,
                flowId: null,
              }
            : await retrievePKCEVerifier(this.storage, this.storageKey, r),
        [o, s] = (i ?? '').split('/');
      try {
        if (!o && this.flowType === 'pkce') throw new AuthPKCECodeVerifierMissingError();
        let { data: t, error: n } = await _request(
          this.fetch,
          'POST',
          `${this.url}/token?grant_type=pkce`,
          {
            headers: this.headers,
            body: {
              auth_code: e,
              code_verifier: o,
            },
            xform: _sessionResponse,
          },
        );
        if ((await removePKCEVerifier(this.storage, this.storageKey, a), n)) throw n;
        if (!t || !t.session || !t.user) {
          let e = new AuthInvalidTokenResponseError();
          return this._returnResult({
            data: {
              user: null,
              session: null,
              redirectType: null,
            },
            error: e,
          });
        }
        return (
          t.session &&
            (await this._saveSession(t.session),
            await this._notifyAllSubscribers(
              s === 'recovery' ? 'PASSWORD_RECOVERY' : 'SIGNED_IN',
              t.session,
            )),
          this._returnResult({
            data: Object.assign(Object.assign({}, t), { redirectType: s ?? null }),
            error: n,
          })
        );
      } catch (e) {
        if ((await removePKCEVerifier(this.storage, this.storageKey, a), isAuthError(e)))
          return this._returnResult({
            data: {
              user: null,
              session: null,
              redirectType: null,
            },
            error: e,
          });
        throw e;
      }
    }
    async signInWithIdToken(e) {
      try {
        let { options: t, provider: n, token: r, access_token: i, nonce: a } = e,
          { data: o, error: s } = await _request(
            this.fetch,
            'POST',
            `${this.url}/token?grant_type=id_token`,
            {
              headers: this.headers,
              body: {
                provider: n,
                id_token: r,
                access_token: i,
                nonce: a,
                gotrue_meta_security: { captcha_token: t?.captchaToken },
              },
              xform: _sessionResponse,
            },
          );
        if (s)
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: s,
          });
        if (!o || !o.session || !o.user) {
          let e = new AuthInvalidTokenResponseError();
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        }
        return (
          o.session &&
            (await this._saveSession(o.session),
            await this._notifyAllSubscribers('SIGNED_IN', o.session)),
          this._returnResult({
            data: o,
            error: s,
          })
        );
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        throw e;
      }
    }
    async signInWithOtp(e) {
      var t, n, r, i, a;
      let o = null;
      try {
        if ('email' in e) {
          let { email: t, options: n } = e,
            r = null,
            i = null;
          this.flowType === 'pkce' && ([r, i, o] = await this._getCodeChallengeAndMethod());
          let { error: a } = await _request(this.fetch, 'POST', `${this.url}/otp`, {
            headers: this.headers,
            body: {
              email: t,
              data: n?.data ?? {},
              create_user: n?.shouldCreateUser ?? !0,
              gotrue_meta_security: { captcha_token: n?.captchaToken },
              code_challenge: r,
              code_challenge_method: i,
            },
            redirectTo: this._maybeAppendFlowIdToRedirect(n?.emailRedirectTo, o),
          });
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: a,
          });
        }
        if ('phone' in e) {
          let { phone: t, options: n } = e,
            { data: r, error: i } = await _request(this.fetch, 'POST', `${this.url}/otp`, {
              headers: this.headers,
              body: {
                phone: t,
                data: n?.data ?? {},
                create_user: n?.shouldCreateUser ?? !0,
                gotrue_meta_security: { captcha_token: n?.captchaToken },
                channel: n?.channel ?? 'sms',
              },
            });
          return this._returnResult({
            data: {
              user: null,
              session: null,
              messageId: r?.message_id,
            },
            error: i,
          });
        }
        throw new AuthInvalidCredentialsError('You must provide either an email or phone number.');
      } catch (e) {
        if ((await removePKCEVerifier(this.storage, this.storageKey, o), isAuthError(e)))
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        throw e;
      }
    }
    async verifyOtp(e) {
      var t, n;
      try {
        let t, n;
        'options' in e && ((t = e.options?.redirectTo), (n = e.options?.captchaToken));
        let { data: r, error: i } = await _request(this.fetch, 'POST', `${this.url}/verify`, {
          headers: this.headers,
          body: Object.assign(Object.assign({}, e), { gotrue_meta_security: { captcha_token: n } }),
          redirectTo: t,
          xform: _sessionResponse,
        });
        if (i) throw i;
        if (!r) throw /* @__PURE__ */ Error('An error occurred on token verification.');
        let a = r.session,
          o = r.user;
        return (
          a?.access_token &&
            (await this._saveSession(a),
            await this._notifyAllSubscribers(
              e.type == 'recovery' ? 'PASSWORD_RECOVERY' : 'SIGNED_IN',
              a,
            )),
          this._returnResult({
            data: {
              user: o,
              session: a,
            },
            error: null,
          })
        );
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        throw e;
      }
    }
    async signInWithSSO(e) {
      var t, n, r, i;
      let a = null;
      try {
        let t = null,
          n = null;
        this.flowType === 'pkce' && ([t, n, a] = await this._getCodeChallengeAndMethod());
        let r = await _request(this.fetch, 'POST', `${this.url}/sso`, {
          body: Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign({}, 'providerId' in e ? { provider_id: e.providerId } : null),
                  'domain' in e ? { domain: e.domain } : null,
                ),
                { redirect_to: this._maybeAppendFlowIdToRedirect(e.options?.redirectTo, a) },
              ),
              e?.options?.captchaToken
                ? { gotrue_meta_security: { captcha_token: e.options.captchaToken } }
                : null,
            ),
            {
              skip_http_redirect: !0,
              code_challenge: t,
              code_challenge_method: n,
            },
          ),
          headers: this.headers,
          xform: _ssoResponse,
        });
        return (
          r.data?.url &&
            isBrowser() &&
            !e.options?.skipBrowserRedirect &&
            window.location.assign(r.data.url),
          this._returnResult(r)
        );
      } catch (e) {
        if ((await removePKCEVerifier(this.storage, this.storageKey, a), isAuthError(e)))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async reauthenticate() {
      return (
        await this.initializePromise,
        this.lock == null
          ? await this._reauthenticate()
          : await this._acquireLock(
              this.lockAcquireTimeout,
              async () => await this._reauthenticate(),
            )
      );
    }
    async _reauthenticate() {
      try {
        return await this._useSession(async (e) => {
          let {
            data: { session: t },
            error: n,
          } = e;
          if (n) throw n;
          if (!t) throw new AuthSessionMissingError();
          let { error: r } = await _request(this.fetch, 'GET', `${this.url}/reauthenticate`, {
            headers: this.headers,
            jwt: t.access_token,
          });
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: r,
          });
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        throw e;
      }
    }
    async resend(e) {
      let t = null;
      try {
        let n = `${this.url}/resend`;
        if ('email' in e) {
          let { email: r, type: i, options: a } = e,
            o = null,
            s = null;
          this.flowType === 'pkce' && ([o, s, t] = await this._getCodeChallengeAndMethod());
          let { error: c } = await _request(this.fetch, 'POST', n, {
            headers: this.headers,
            body: {
              email: r,
              type: i,
              gotrue_meta_security: { captcha_token: a?.captchaToken },
              code_challenge: o,
              code_challenge_method: s,
            },
            redirectTo: this._maybeAppendFlowIdToRedirect(a?.emailRedirectTo, t),
          });
          return (
            c && (await removePKCEVerifier(this.storage, this.storageKey, t)),
            this._returnResult({
              data: {
                user: null,
                session: null,
              },
              error: c,
            })
          );
        }
        if ('phone' in e) {
          let { phone: t, type: r, options: i } = e,
            { data: a, error: o } = await _request(this.fetch, 'POST', n, {
              headers: this.headers,
              body: {
                phone: t,
                type: r,
                gotrue_meta_security: { captcha_token: i?.captchaToken },
              },
            });
          return this._returnResult({
            data: {
              user: null,
              session: null,
              messageId: a?.message_id,
            },
            error: o,
          });
        }
        throw new AuthInvalidCredentialsError(
          'You must provide either an email or phone number and a type',
        );
      } catch (e) {
        if ((await removePKCEVerifier(this.storage, this.storageKey, t), isAuthError(e)))
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        throw e;
      }
    }
    async getSession() {
      return (
        await this.initializePromise,
        this.lock == null
          ? await this._useSession(async (e) => e)
          : await this._acquireLock(this.lockAcquireTimeout, async () =>
              this._useSession(async (e) => e),
            )
      );
    }
    async _acquireLock(e, t) {
      this._debug('#_acquireLock', 'begin', e);
      try {
        if (this.lockAcquired) {
          let e = this.pendingInLock.length
              ? this.pendingInLock[this.pendingInLock.length - 1]
              : Promise.resolve(),
            n = (async () => (await e, await t()))();
          return (
            this.pendingInLock.push(
              (async () => {
                try {
                  await n;
                } catch {}
              })(),
            ),
            n
          );
        }
        return await this.lock(`lock:${this.storageKey}`, e, async () => {
          this._debug('#_acquireLock', 'lock acquired for storage key', this.storageKey);
          try {
            this.lockAcquired = !0;
            let e = t();
            for (
              this.pendingInLock.push(
                (async () => {
                  try {
                    await e;
                  } catch {}
                })(),
              ),
                await e;
              this.pendingInLock.length;
            ) {
              let e = [...this.pendingInLock];
              (await Promise.all(e), this.pendingInLock.splice(0, e.length));
            }
            return await e;
          } finally {
            (this._debug('#_acquireLock', 'lock released for storage key', this.storageKey),
              (this.lockAcquired = !1));
          }
        });
      } finally {
        this._debug('#_acquireLock', 'end');
      }
    }
    async _useSession(e) {
      this._debug('#_useSession', 'begin');
      try {
        return await e(await this.__loadSession());
      } finally {
        this._debug('#_useSession', 'end');
      }
    }
    async __loadSession() {
      (this._debug('#__loadSession()', 'begin'),
        this.lock != null &&
          !this.lockAcquired &&
          this._debug(
            '#__loadSession()',
            'used outside of an acquired lock!',
            /* @__PURE__ */ Error().stack,
          ));
      try {
        let e = null,
          t = await getItemAsync(this.storage, this.storageKey);
        if (
          (this._debug('#getSession()', 'session from storage', t),
          t !== null &&
            (this._isValidSession(t)
              ? (e = t)
              : (this._debug('#getSession()', 'session from storage is not valid'),
                await this._removeSession())),
          !e)
        )
          return {
            data: { session: null },
            error: null,
          };
        let n = e.expires_at ? e.expires_at * 1e3 - Date.now() < EXPIRY_MARGIN_MS : !1;
        if (
          (this._debug(
            '#__loadSession()',
            `session has${n ? '' : ' not'} expired`,
            'expires_at',
            e.expires_at,
          ),
          !n)
        ) {
          if (this.userStorage) {
            let t = await getItemAsync(this.userStorage, this.storageKey + '-user');
            t?.user ? (e.user = t.user) : (e.user = userNotAvailableProxy());
          }
          if (this.storage.isServer && e.user && !e.user.__isUserNotAvailableProxy) {
            let t = { value: this.suppressGetSessionWarning };
            ((e.user = insecureUserWarningProxy(e.user, t)),
              t.value && (this.suppressGetSessionWarning = !0));
          }
          return {
            data: { session: e },
            error: null,
          };
        }
        let { data: r, error: i } = await this._callRefreshToken(e.refresh_token);
        if (i) {
          if (e.expires_at && e.expires_at * 1e3 > Date.now()) {
            let t = await getItemAsync(this.storage, this.storageKey);
            if (t && t.refresh_token === e.refresh_token)
              return this._returnResult({
                data: { session: e },
                error: null,
              });
          }
          return this._returnResult({
            data: { session: null },
            error: i,
          });
        }
        return this._returnResult({
          data: { session: r },
          error: null,
        });
      } finally {
        this._debug('#__loadSession()', 'end');
      }
    }
    async getUser(e) {
      if (e) return await this._getUser(e);
      await this.initializePromise;
      let t;
      return (
        (t =
          this.lock == null
            ? await this._getUser()
            : await this._acquireLock(this.lockAcquireTimeout, async () => await this._getUser())),
        t.data.user && (this.suppressGetSessionWarning = !0),
        t
      );
    }
    async _getUser(e) {
      try {
        return e
          ? await _request(this.fetch, 'GET', `${this.url}/user`, {
              headers: this.headers,
              jwt: e,
              xform: _userResponse,
            })
          : await this._useSession(async (e) => {
              var t, n, r;
              let { data: i, error: a } = e;
              if (a) throw a;
              return !i.session?.access_token && !this.hasCustomAuthorizationHeader
                ? {
                    data: { user: null },
                    error: new AuthSessionMissingError(),
                  }
                : await _request(this.fetch, 'GET', `${this.url}/user`, {
                    headers: this.headers,
                    jwt: i.session?.access_token ?? void 0,
                    xform: _userResponse,
                  });
            });
      } catch (e) {
        if (isAuthError(e))
          return (
            isAuthSessionMissingError(e) && (await this._removeSession()),
            this._returnResult({
              data: { user: null },
              error: e,
            })
          );
        throw e;
      }
    }
    async updateUser(e, t = {}) {
      return (
        await this.initializePromise,
        this.lock == null
          ? await this._updateUser(e, t)
          : await this._acquireLock(
              this.lockAcquireTimeout,
              async () => await this._updateUser(e, t),
            )
      );
    }
    async _updateUser(e, t = {}) {
      let n = null;
      try {
        return await this._useSession(async (r) => {
          let { data: i, error: a } = r;
          if (a) throw a;
          if (!i.session) throw new AuthSessionMissingError();
          let o = i.session,
            s = null,
            c = null;
          this.flowType === 'pkce' &&
            e.email != null &&
            ([s, c, n] = await this._getCodeChallengeAndMethod());
          let { data: l, error: u } = await _request(this.fetch, 'PUT', `${this.url}/user`, {
            headers: this.headers,
            redirectTo: this._maybeAppendFlowIdToRedirect(t?.emailRedirectTo, n),
            body: Object.assign(Object.assign({}, e), {
              code_challenge: s,
              code_challenge_method: c,
            }),
            jwt: o.access_token,
            xform: _userResponse,
          });
          if (u) throw u;
          return (
            (o.user = l.user),
            await this._saveSession(o),
            await this._notifyAllSubscribers('USER_UPDATED', o),
            this._returnResult({
              data: { user: o.user },
              error: null,
            })
          );
        });
      } catch (e) {
        if ((await removePKCEVerifier(this.storage, this.storageKey, n), isAuthError(e)))
          return this._returnResult({
            data: { user: null },
            error: e,
          });
        throw e;
      }
    }
    async setSession(e) {
      return (
        await this.initializePromise,
        this.lock == null
          ? await this._setSession(e)
          : await this._acquireLock(this.lockAcquireTimeout, async () => await this._setSession(e))
      );
    }
    async _setSession(e) {
      try {
        if (!e.access_token || !e.refresh_token) throw new AuthSessionMissingError();
        let t = Date.now() / 1e3,
          n = t,
          r = !0,
          i = null,
          { payload: a } = decodeJWT(e.access_token);
        if ((a.exp && ((n = a.exp), (r = n <= t)), r)) {
          let { data: t, error: n } = await this._callRefreshToken(e.refresh_token);
          if (n)
            return this._returnResult({
              data: {
                user: null,
                session: null,
              },
              error: n,
            });
          if (!t)
            return {
              data: {
                user: null,
                session: null,
              },
              error: null,
            };
          i = t;
        } else {
          let { data: r, error: a } = await this._getUser(e.access_token);
          if (a)
            return this._returnResult({
              data: {
                user: null,
                session: null,
              },
              error: a,
            });
          ((i = {
            access_token: e.access_token,
            refresh_token: e.refresh_token,
            user: r.user,
            token_type: 'bearer',
            expires_in: n - t,
            expires_at: n,
          }),
            await this._saveSession(i),
            await this._notifyAllSubscribers('SIGNED_IN', i));
        }
        return this._returnResult({
          data: {
            user: i.user,
            session: i,
          },
          error: null,
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: {
              session: null,
              user: null,
            },
            error: e,
          });
        throw e;
      }
    }
    async refreshSession(e) {
      return (
        await this.initializePromise,
        this.lock == null
          ? await this._refreshSession(e)
          : await this._acquireLock(
              this.lockAcquireTimeout,
              async () => await this._refreshSession(e),
            )
      );
    }
    async _refreshSession(e) {
      try {
        return await this._useSession(async (t) => {
          var n;
          if (!e) {
            let { data: n, error: r } = t;
            if (r) throw r;
            e = n.session ?? void 0;
          }
          if (!e?.refresh_token) throw new AuthSessionMissingError();
          let { data: r, error: i } = await this._callRefreshToken(e.refresh_token);
          return i
            ? this._returnResult({
                data: {
                  user: null,
                  session: null,
                },
                error: i,
              })
            : r
              ? this._returnResult({
                  data: {
                    user: r.user,
                    session: r,
                  },
                  error: null,
                })
              : this._returnResult({
                  data: {
                    user: null,
                    session: null,
                  },
                  error: null,
                });
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: {
              user: null,
              session: null,
            },
            error: e,
          });
        throw e;
      }
    }
    async _getSessionFromURL(e, t) {
      var n;
      try {
        if (!isBrowser()) throw new AuthImplicitGrantRedirectError('No browser detected.');
        if (e.error || e.error_description || e.error_code)
          throw new AuthImplicitGrantRedirectError(
            e.error_description || 'Error in URL with unspecified error_description',
            {
              error: e.error || 'unspecified_error',
              code: e.error_code || 'unspecified_code',
            },
          );
        switch (t) {
          case 'implicit':
            if (this.flowType === 'pkce')
              throw new AuthPKCEGrantCodeExchangeError('Not a valid PKCE flow url.');
            break;
          case 'pkce':
            if (this.flowType === 'implicit')
              throw new AuthImplicitGrantRedirectError('Not a valid implicit grant flow url.');
        }
        if (t === 'pkce') {
          if ((this._debug('#_initialize()', 'begin', 'is PKCE flow', !0), !e.code))
            throw new AuthPKCEGrantCodeExchangeError('No code detected.');
          let { data: t, error: n } = await this._exchangeCodeForSession(e.code, {
            flowId: e[PKCE_FLOW_ID_PARAM],
          });
          if (n) throw n;
          let r = new URL(window.location.href);
          return (
            r.searchParams.delete('code'),
            r.searchParams.delete(PKCE_FLOW_ID_PARAM),
            window.history.replaceState(window.history.state, '', r.toString()),
            {
              data: {
                session: t.session,
                redirectType: t.redirectType ?? null,
              },
              error: null,
            }
          );
        }
        let {
          provider_token: n,
          provider_refresh_token: r,
          access_token: i,
          refresh_token: a,
          expires_in: o,
          expires_at: s,
          token_type: c,
        } = e;
        if (!i || !o || !a || !c)
          throw new AuthImplicitGrantRedirectError('No session defined in URL');
        let l = Math.round(Date.now() / 1e3),
          u = parseInt(o),
          d = l + u;
        s && (d = parseInt(s));
        let f = d - l;
        f * 1e3 <= 3e4 &&
          console.warn(
            `@supabase/gotrue-js: Session as retrieved from URL expires in ${f}s, should have been closer to ${u}s`,
          );
        let p = d - u;
        l - p >= 120
          ? console.warn(
              '@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale',
              p,
              d,
              l,
            )
          : l - p < 0 &&
            console.warn(
              '@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew',
              p,
              d,
              l,
            );
        let { data: h, error: g } = await this._getUser(i);
        if (g) throw g;
        let v = {
          provider_token: n,
          provider_refresh_token: r,
          access_token: i,
          expires_in: u,
          expires_at: d,
          refresh_token: a,
          token_type: c,
          user: h.user,
        };
        return (
          (window.location.hash = ''),
          this._debug('#_getSessionFromURL()', 'clearing window.location.hash'),
          this._returnResult({
            data: {
              session: v,
              redirectType: e.type,
            },
            error: null,
          })
        );
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: {
              session: null,
              redirectType: null,
            },
            error: e,
          });
        throw e;
      }
    }
    _isImplicitGrantCallback(e) {
      return typeof this.detectSessionInUrl == 'function'
        ? this.detectSessionInUrl(new URL(window.location.href), e)
        : !!(e.access_token || e.error || e.error_description || e.error_code);
    }
    async _isPKCECallback(e) {
      if (!e.code) return !1;
      let t = validatePKCEFlowId(e[PKCE_FLOW_ID_PARAM]);
      return t && (await getItemAsync(this.storage, pkceVerifierSlotKey(this.storageKey, t)))
        ? !0
        : !!(await getItemAsync(this.storage, `${this.storageKey}-code-verifier`));
    }
    async signOut(e = { scope: 'global' }) {
      return (
        await this.initializePromise,
        this.lock == null
          ? await this._signOut(e)
          : await this._acquireLock(this.lockAcquireTimeout, async () => await this._signOut(e))
      );
    }
    async _signOut({ scope: e } = { scope: 'global' }) {
      return await this._useSession(async (t) => {
        var n;
        let r = async () => {
            await this._removeSession();
          },
          { data: i, error: a } = t;
        if (a && !isAuthSessionMissingError(a)) return this._returnResult({ error: a });
        let o = i.session?.access_token;
        if (o) {
          let { error: t } = await this.admin.signOut(o, e);
          if (
            t &&
            !(
              (isAuthApiError(t) && (t.status === 404 || t.status === 401 || t.status === 403)) ||
              isAuthSessionMissingError(t)
            )
          )
            return (e !== 'others' && (await r()), this._returnResult({ error: t }));
        }
        return (e !== 'others' && (await r()), this._returnResult({ error: null }));
      });
    }
    onAuthStateChange(e) {
      let t = generateCallbackId(),
        n = {
          id: t,
          callback: e,
          unsubscribe: () => {
            (this._debug('#unsubscribe()', 'state change callback with id removed', t),
              this.stateChangeEmitters.delete(t));
          },
        };
      return (
        this._debug('#onAuthStateChange()', 'registered callback with id', t),
        this.stateChangeEmitters.set(t, n),
        (async () => {
          (await this.initializePromise,
            this.lock == null
              ? await this._emitInitialSession(t)
              : await this._acquireLock(this.lockAcquireTimeout, async () => {
                  this._emitInitialSession(t);
                }));
        })(),
        { data: { subscription: n } }
      );
    }
    async _emitInitialSession(e) {
      return await this._useSession(async (t) => {
        var n, r;
        try {
          let {
            data: { session: n },
            error: r,
          } = t;
          if (r) throw r;
          (await this.stateChangeEmitters.get(e)?.callback('INITIAL_SESSION', n),
            this._debug('INITIAL_SESSION', 'callback id', e, 'session', n));
        } catch (t) {
          (await this.stateChangeEmitters.get(e)?.callback('INITIAL_SESSION', null),
            this._debug('INITIAL_SESSION', 'callback id', e, 'error', t),
            isAuthSessionMissingError(t) ||
            isAuthRetryableFetchError(t) ||
            (isAuthApiError(t) &&
              (t.code === 'refresh_token_not_found' ||
                t.code === 'refresh_token_already_used' ||
                t.code === 'session_expired'))
              ? console.warn(t)
              : console.error(t));
        }
      });
    }
    async resetPasswordForEmail(e, t = {}) {
      let n = null,
        r = null,
        i = null;
      this.flowType === 'pkce' && ([n, r, i] = await this._getCodeChallengeAndMethod(!0));
      try {
        return await _request(this.fetch, 'POST', `${this.url}/recover`, {
          body: {
            email: e,
            code_challenge: n,
            code_challenge_method: r,
            gotrue_meta_security: { captcha_token: t.captchaToken },
          },
          headers: this.headers,
          redirectTo: this._maybeAppendFlowIdToRedirect(t.redirectTo, i),
        });
      } catch (e) {
        if ((await removePKCEVerifier(this.storage, this.storageKey, i), isAuthError(e)))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async getUserIdentities() {
      var e;
      try {
        let { data: e, error: t } = await this.getUser();
        if (t) throw t;
        return this._returnResult({
          data: { identities: e.user.identities ?? [] },
          error: null,
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async linkIdentity(e) {
      return 'token' in e ? this.linkIdentityIdToken(e) : this.linkIdentityOAuth(e);
    }
    async linkIdentityOAuth(e) {
      var t;
      let n = null;
      try {
        let { data: t, error: r } = await this._useSession(async (t) => {
          var r, i, a, o, s;
          let { data: c, error: l } = t;
          if (l) throw l;
          let { url: u, flowId: d } = await this._getUrlForProvider(
            `${this.url}/user/identities/authorize`,
            e.provider,
            {
              redirectTo: e.options?.redirectTo,
              scopes: e.options?.scopes,
              queryParams: e.options?.queryParams,
              skipBrowserRedirect: !0,
            },
          );
          return (
            (n = d),
            await _request(this.fetch, 'GET', u, {
              headers: this.headers,
              jwt: c.session?.access_token ?? void 0,
            })
          );
        });
        if (r) throw r;
        return (
          isBrowser() && !e.options?.skipBrowserRedirect && window.location.assign(t?.url),
          this._returnResult({
            data: {
              provider: e.provider,
              url: t?.url,
              flowId: n,
            },
            error: null,
          })
        );
      } catch (t) {
        if (isAuthError(t))
          return this._returnResult({
            data: {
              provider: e.provider,
              url: null,
              flowId: n,
            },
            error: t,
          });
        throw t;
      }
    }
    async linkIdentityIdToken(e) {
      return await this._useSession(async (t) => {
        var n;
        try {
          let {
            error: n,
            data: { session: r },
          } = t;
          if (n) throw n;
          let { options: i, provider: a, token: o, access_token: s, nonce: c } = e,
            { data: l, error: u } = await _request(
              this.fetch,
              'POST',
              `${this.url}/token?grant_type=id_token`,
              {
                headers: this.headers,
                jwt: r?.access_token ?? void 0,
                body: {
                  provider: a,
                  id_token: o,
                  access_token: s,
                  nonce: c,
                  link_identity: !0,
                  gotrue_meta_security: { captcha_token: i?.captchaToken },
                },
                xform: _sessionResponse,
              },
            );
          return u
            ? this._returnResult({
                data: {
                  user: null,
                  session: null,
                },
                error: u,
              })
            : !l || !l.session || !l.user
              ? this._returnResult({
                  data: {
                    user: null,
                    session: null,
                  },
                  error: new AuthInvalidTokenResponseError(),
                })
              : (l.session &&
                  (await this._saveSession(l.session),
                  await this._notifyAllSubscribers('USER_UPDATED', l.session)),
                this._returnResult({
                  data: l,
                  error: u,
                }));
        } catch (e) {
          if ((await removePKCEVerifier(this.storage, this.storageKey, null), isAuthError(e)))
            return this._returnResult({
              data: {
                user: null,
                session: null,
              },
              error: e,
            });
          throw e;
        }
      });
    }
    async unlinkIdentity(e) {
      try {
        return await this._useSession(async (t) => {
          var n, r;
          let { data: i, error: a } = t;
          if (a) throw a;
          return await _request(
            this.fetch,
            'DELETE',
            `${this.url}/user/identities/${e.identity_id}`,
            {
              headers: this.headers,
              jwt: i.session?.access_token ?? void 0,
            },
          );
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async _refreshAccessToken(e) {
      let t = '#_refreshAccessToken()';
      this._debug(t, 'begin');
      try {
        let n = Date.now();
        return await retryable(
          async (n) => (
            n > 0 && (await sleep(200 * 2 ** (n - 1))),
            this._debug(t, 'refreshing attempt', n),
            await _request(this.fetch, 'POST', `${this.url}/token?grant_type=refresh_token`, {
              body: { refresh_token: e },
              headers: this.headers,
              xform: _sessionResponse,
            })
          ),
          (e, t) => {
            let r = 200 * 2 ** e;
            return t && isAuthRetryableFetchError(t) && Date.now() + r - n < 3e4;
          },
        );
      } catch (e) {
        if ((this._debug(t, 'error', e), isAuthError(e)))
          return this._returnResult({
            data: {
              session: null,
              user: null,
            },
            error: e,
          });
        throw e;
      } finally {
        this._debug(t, 'end');
      }
    }
    _isValidSession(e) {
      return (
        typeof e == 'object' &&
        !!e &&
        'access_token' in e &&
        'refresh_token' in e &&
        'expires_at' in e
      );
    }
    async _handleProviderSignIn(e, t) {
      let { url: n, flowId: r } = await this._getUrlForProvider(`${this.url}/authorize`, e, {
        redirectTo: t.redirectTo,
        scopes: t.scopes,
        queryParams: t.queryParams,
      });
      return (
        this._debug('#_handleProviderSignIn()', 'provider', e, 'options', t, 'url', n),
        isBrowser() && !t.skipBrowserRedirect && window.location.assign(n),
        {
          data: {
            provider: e,
            url: n,
            flowId: r,
          },
          error: null,
        }
      );
    }
    async _recoverAndRefresh() {
      var e, t;
      let n = '#_recoverAndRefresh()';
      this._debug(n, 'begin');
      try {
        let e = await getItemAsync(this.storage, this.storageKey);
        if (e && this.userStorage) {
          let t = await getItemAsync(this.userStorage, this.storageKey + '-user');
          (!this.storage.isServer &&
            Object.is(this.storage, this.userStorage) &&
            !t &&
            ((t = { user: e.user }),
            await setItemAsync(this.userStorage, this.storageKey + '-user', t)),
            (e.user = t?.user ?? userNotAvailableProxy()));
        } else if (e && !e.user && !e.user) {
          let t = await getItemAsync(this.storage, this.storageKey + '-user');
          t && t?.user
            ? ((e.user = t.user),
              await removeItemAsync(this.storage, this.storageKey + '-user'),
              await setItemAsync(this.storage, this.storageKey, e))
            : (e.user = userNotAvailableProxy());
        }
        if ((this._debug(n, 'session from storage', e), !this._isValidSession(e))) {
          (this._debug(n, 'session is not valid'), e !== null && (await this._removeSession()));
          return;
        }
        let t = (e.expires_at ?? Infinity) * 1e3 - Date.now() < EXPIRY_MARGIN_MS;
        if (
          (this._debug(
            n,
            `session has${t ? '' : ' not'} expired with margin of ${EXPIRY_MARGIN_MS}s`,
          ),
          t)
        ) {
          if (this.autoRefreshToken && e.refresh_token) {
            let { error: t } = await this._callRefreshToken(e.refresh_token);
            t &&
              (isAuthRefreshDiscardedError(t)
                ? this._debug(n, 'refresh discarded by commit guard', t)
                : this._debug(n, 'refresh failed', t));
          }
        } else if (e.user && e.user.__isUserNotAvailableProxy === !0)
          try {
            let { data: t, error: r } = await this._getUser(e.access_token);
            !r && t?.user
              ? ((e.user = t.user),
                await this._saveSession(e),
                await this._notifyAllSubscribers('SIGNED_IN', e))
              : this._debug(n, 'could not get user data, skipping SIGNED_IN notification');
          } catch (e) {
            (console.error('Error getting user data:', e),
              this._debug(n, 'error getting user data, skipping SIGNED_IN notification', e));
          }
        else await this._notifyAllSubscribers('SIGNED_IN', e);
      } catch (e) {
        (this._debug(n, 'error', e),
          isAuthRetryableFetchError(e) ? console.warn(e) : console.error(e));
        return;
      } finally {
        this._debug(n, 'end');
      }
    }
    async _callRefreshToken(e) {
      var t, n;
      if (!e) throw new AuthSessionMissingError();
      if (this.refreshingDeferred) return this.refreshingDeferred.promise;
      if (
        this.lastRefreshFailure &&
        this.lastRefreshFailure.refreshToken === e &&
        Date.now() < this.lastRefreshFailure.expiresAt
      )
        return (
          this._debug('#_callRefreshToken()', 'returning cached failure (cooldown active)'),
          this.lastRefreshFailure.result
        );
      let r = '#_callRefreshToken()';
      this._debug(r, 'begin');
      try {
        this.refreshingDeferred = new Deferred();
        let t = await getItemAsync(this.storage, this.storageKey),
          { data: n, error: i } = await this._refreshAccessToken(e);
        if (i) throw i;
        if (!n.session) throw new AuthSessionMissingError();
        let a = await getItemAsync(this.storage, this.storageKey);
        if (t !== null && (a === null || a.refresh_token !== t.refresh_token)) {
          this._debug(
            r,
            'commit guard: storage changed since refresh started, discarding rotated tokens',
            {
              startedWith: 'present',
              nowHolds: a ? 'replaced' : 'cleared',
            },
          );
          let e = {
            data: null,
            error: new AuthRefreshDiscardedError(),
          };
          return (this.refreshingDeferred.resolve(e), e);
        }
        let o = this._sessionRemovalEpoch;
        if ((await this._saveSession(n.session), this._sessionRemovalEpoch !== o)) {
          (this._debug(
            r,
            'commit guard (post-save): _removeSession ran during _saveSession, undoing write',
          ),
            await removeItemAsync(this.storage, this.storageKey),
            this.userStorage &&
              (await removeItemAsync(this.userStorage, this.storageKey + '-user')));
          let e = {
            data: null,
            error: new AuthRefreshDiscardedError(),
          };
          return (this.refreshingDeferred.resolve(e), e);
        }
        await this._notifyAllSubscribers('TOKEN_REFRESHED', n.session);
        let s = {
          data: n.session,
          error: null,
        };
        return ((this.lastRefreshFailure = null), this.refreshingDeferred.resolve(s), s);
      } catch (i) {
        if ((this._debug(r, 'error', i), isAuthError(i))) {
          let n = {
            data: null,
            error: i,
          };
          if (!isAuthRetryableFetchError(i)) {
            let e = await getItemAsync(this.storage, this.storageKey);
            e?.expires_at && e.expires_at * 1e3 > Date.now()
              ? this._debug(
                  r,
                  'proactive refresh failed, access token still valid — preserving session',
                )
              : await this._removeSession();
          }
          return (
            (this.lastRefreshFailure = {
              refreshToken: e,
              result: n,
              expiresAt: Date.now() + REFRESH_FAILURE_COOLDOWN_MS,
            }),
            (t = this.refreshingDeferred) == null || t.resolve(n),
            n
          );
        }
        throw ((n = this.refreshingDeferred) == null || n.reject(i), i);
      } finally {
        ((this.refreshingDeferred = null), this._debug(r, 'end'));
      }
    }
    async _notifyAllSubscribers(e, t, n = !0) {
      if (this._pendingInitNotifications !== null && n) {
        this._pendingInitNotifications.push({
          event: e,
          session: t,
          broadcast: n,
        });
        return;
      }
      let r = `#_notifyAllSubscribers(${e})`;
      this._debug(r, 'begin', t, `broadcast = ${n}`);
      try {
        this.broadcastChannel &&
          n &&
          this.broadcastChannel.postMessage({
            event: e,
            session: t,
          });
        let r = [],
          i = Array.from(this.stateChangeEmitters.values()).map(async (n) => {
            try {
              await n.callback(e, t);
            } catch (e) {
              r.push(e);
            }
          });
        if ((await Promise.all(i), r.length > 0)) {
          for (let e = 0; e < r.length; e += 1) console.error(r[e]);
          throw r[0];
        }
      } finally {
        this._debug(r, 'end');
      }
    }
    async _saveSession(e) {
      (this._debug('#_saveSession()', e), (this.suppressGetSessionWarning = !0));
      let t = Object.assign({}, e),
        n = t.user && t.user.__isUserNotAvailableProxy === !0;
      if (this.userStorage) {
        !n &&
          t.user &&
          (await setItemAsync(this.userStorage, this.storageKey + '-user', { user: t.user }));
        let e = Object.assign({}, t);
        delete e.user;
        let r = deepClone(e);
        await setItemAsync(this.storage, this.storageKey, r);
      } else {
        let e = deepClone(t);
        await setItemAsync(this.storage, this.storageKey, e);
      }
    }
    async _removeSession() {
      ((this._sessionRemovalEpoch += 1),
        this._debug('#_removeSession()'),
        (this.lastRefreshFailure = null),
        (this.suppressGetSessionWarning = !1),
        await removeItemAsync(this.storage, this.storageKey),
        await removeAllPKCEVerifiers(this.storage, this.storageKey),
        await removeItemAsync(this.storage, this.storageKey + '-user'),
        this.userStorage && (await removeItemAsync(this.userStorage, this.storageKey + '-user')),
        await this._notifyAllSubscribers('SIGNED_OUT', null));
    }
    _removeVisibilityChangedCallback() {
      this._debug('#_removeVisibilityChangedCallback()');
      let e = this.visibilityChangedCallback;
      this.visibilityChangedCallback = null;
      try {
        e &&
          isBrowser() &&
          window != null &&
          window.removeEventListener &&
          window.removeEventListener('visibilitychange', e);
      } catch (e) {
        console.error('removing visibilitychange callback failed', e);
      }
    }
    async _startAutoRefresh() {
      (await this._stopAutoRefresh(), this._debug('#_startAutoRefresh()'));
      let e = setInterval(() => this._autoRefreshTokenTick(), AUTO_REFRESH_TICK_DURATION_MS);
      ((this.autoRefreshTicker = e),
        e && typeof e == 'object' && typeof e.unref == 'function'
          ? e.unref()
          : typeof Deno < 'u' && typeof Deno.unrefTimer == 'function' && Deno.unrefTimer(e));
      let t = setTimeout(async () => {
        (await this.initializePromise, await this._autoRefreshTokenTick());
      }, 0);
      ((this.autoRefreshTickTimeout = t),
        t && typeof t == 'object' && typeof t.unref == 'function'
          ? t.unref()
          : typeof Deno < 'u' && typeof Deno.unrefTimer == 'function' && Deno.unrefTimer(t));
    }
    async _stopAutoRefresh() {
      this._debug('#_stopAutoRefresh()');
      let e = this.autoRefreshTicker;
      ((this.autoRefreshTicker = null), e && clearInterval(e));
      let t = this.autoRefreshTickTimeout;
      ((this.autoRefreshTickTimeout = null), t && clearTimeout(t));
    }
    async startAutoRefresh() {
      (this._removeVisibilityChangedCallback(), await this._startAutoRefresh());
    }
    async stopAutoRefresh() {
      (this._removeVisibilityChangedCallback(), await this._stopAutoRefresh());
    }
    async dispose() {
      var e;
      (this._removeVisibilityChangedCallback(),
        await this._stopAutoRefresh(),
        (e = this.broadcastChannel) == null || e.close(),
        (this.broadcastChannel = null),
        this.stateChangeEmitters.clear());
    }
    async _autoRefreshTokenTick() {
      if ((this._debug('#_autoRefreshTokenTick()', 'begin'), this.lock != null)) {
        try {
          await this._acquireLock(0, async () => {
            try {
              let e = Date.now();
              try {
                return await this._useSession(async (t) => {
                  let {
                    data: { session: n },
                  } = t;
                  if (!n || !n.refresh_token || !n.expires_at) {
                    this._debug('#_autoRefreshTokenTick()', 'no session');
                    return;
                  }
                  let r = Math.floor((n.expires_at * 1e3 - e) / AUTO_REFRESH_TICK_DURATION_MS);
                  (this._debug(
                    '#_autoRefreshTokenTick()',
                    `access token expires in ${r} ticks, a tick lasts ${AUTO_REFRESH_TICK_DURATION_MS}ms, refresh threshold is 3 ticks`,
                  ),
                    r <= 3 && (await this._callRefreshToken(n.refresh_token)));
                });
              } catch (e) {
                console.error(
                  'Auto refresh tick failed with error. This is likely a transient error.',
                  e,
                );
              }
            } finally {
              this._debug('#_autoRefreshTokenTick()', 'end');
            }
          });
        } catch (e) {
          if (e instanceof LockAcquireTimeoutError)
            this._debug('auto refresh token tick lock not available');
          else throw e;
        }
        return;
      }
      if (this.refreshingDeferred !== null) {
        this._debug('#_autoRefreshTokenTick()', 'refresh already in flight, skipping');
        return;
      }
      try {
        let e = Date.now();
        try {
          await this._useSession(async (t) => {
            let {
              data: { session: n },
            } = t;
            if (!n || !n.refresh_token || !n.expires_at) {
              this._debug('#_autoRefreshTokenTick()', 'no session');
              return;
            }
            let r = Math.floor((n.expires_at * 1e3 - e) / AUTO_REFRESH_TICK_DURATION_MS);
            (this._debug(
              '#_autoRefreshTokenTick()',
              `access token expires in ${r} ticks, a tick lasts ${AUTO_REFRESH_TICK_DURATION_MS}ms, refresh threshold is 3 ticks`,
            ),
              r <= 3 && (await this._callRefreshToken(n.refresh_token)));
          });
        } catch (e) {
          console.error(
            'Auto refresh tick failed with error. This is likely a transient error.',
            e,
          );
        }
      } finally {
        this._debug('#_autoRefreshTokenTick()', 'end');
      }
    }
    async _handleVisibilityChange() {
      if (
        (this._debug('#_handleVisibilityChange()'),
        !isBrowser() || !(window != null && window.addEventListener))
      )
        return (this.autoRefreshToken && this.startAutoRefresh(), !1);
      try {
        ((this.visibilityChangedCallback = async () => {
          try {
            await this._onVisibilityChanged(!1);
          } catch (e) {
            this._debug('#visibilityChangedCallback', 'error', e);
          }
        }),
          window == null ||
            window.addEventListener('visibilitychange', this.visibilityChangedCallback),
          await this._onVisibilityChanged(!0));
      } catch (e) {
        console.error('_handleVisibilityChange', e);
      }
    }
    async _onVisibilityChanged(e) {
      let t = `#_onVisibilityChanged(${e})`;
      if (
        (this._debug(t, 'visibilityState', document.visibilityState),
        document.visibilityState === 'visible')
      ) {
        if ((this.autoRefreshToken && this._startAutoRefresh(), !e)) {
          if ((await this.initializePromise, this.lock != null))
            await this._acquireLock(this.lockAcquireTimeout, async () => {
              if (document.visibilityState !== 'visible') {
                this._debug(
                  t,
                  'acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting',
                );
                return;
              }
              await this._recoverAndRefresh();
            });
          else {
            if (document.visibilityState !== 'visible') {
              this._debug(t, 'visibilityState is no longer visible, skipping recovery');
              return;
            }
            await this._recoverAndRefresh();
          }
        }
      } else
        document.visibilityState === 'hidden' && this.autoRefreshToken && this._stopAutoRefresh();
    }
    async _getUrlForProvider(e, t, n) {
      let r = n?.redirectTo,
        i = null,
        a = null,
        o = null;
      this.flowType === 'pkce' &&
        (([i, a, o] = await this._getCodeChallengeAndMethod()),
        (r = this._maybeAppendFlowIdToRedirect(r, o)));
      let s = [`provider=${encodeURIComponent(t)}`];
      if (
        (r && s.push(`redirect_to=${encodeURIComponent(r)}`),
        n?.scopes && s.push(`scopes=${encodeURIComponent(n.scopes)}`),
        i != null && a != null)
      ) {
        let e = new URLSearchParams({
          code_challenge: `${encodeURIComponent(i)}`,
          code_challenge_method: `${encodeURIComponent(a)}`,
        });
        s.push(e.toString());
      }
      if (n?.queryParams) {
        let e = new URLSearchParams(n.queryParams);
        s.push(e.toString());
      }
      return (
        n?.skipBrowserRedirect && s.push(`skip_http_redirect=${n.skipBrowserRedirect}`),
        {
          url: `${e}?${s.join('&')}`,
          flowId: o,
        }
      );
    }
    _maybeAppendFlowIdToRedirect(e, t) {
      return !e || !t || !this.experimental.appendPkceFlowIdToRedirects
        ? (e ?? void 0)
        : appendFlowIdToRedirectTo(e, t);
    }
    async _getCodeChallengeAndMethod(e = !1) {
      return getCodeChallengeAndMethod(this.storage, this.storageKey, e, (e) =>
        this._debug(
          '#_getCodeChallengeAndMethod()',
          'evicted oldest pending PKCE verifier slot',
          e,
        ),
      );
    }
    async _unenroll(e) {
      try {
        return await this._useSession(async (t) => {
          var n;
          let { data: r, error: i } = t;
          return i
            ? this._returnResult({
                data: null,
                error: i,
              })
            : await _request(this.fetch, 'DELETE', `${this.url}/factors/${e.factorId}`, {
                headers: this.headers,
                jwt: r?.session?.access_token,
              });
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async _enroll(e) {
      try {
        return await this._useSession(async (t) => {
          var n, r;
          let { data: i, error: a } = t;
          if (a)
            return this._returnResult({
              data: null,
              error: a,
            });
          let o = Object.assign(
              {
                friendly_name: e.friendlyName,
                factor_type: e.factorType,
              },
              e.factorType === 'phone'
                ? { phone: e.phone }
                : e.factorType === 'totp'
                  ? { issuer: e.issuer }
                  : {},
            ),
            { data: s, error: c } = await _request(this.fetch, 'POST', `${this.url}/factors`, {
              body: o,
              headers: this.headers,
              jwt: i?.session?.access_token,
            });
          return c
            ? this._returnResult({
                data: null,
                error: c,
              })
            : (e.factorType === 'totp' &&
                s.type === 'totp' &&
                s?.totp?.qr_code &&
                (s.totp.qr_code = `data:image/svg+xml;utf-8,${s.totp.qr_code}`),
              this._returnResult({
                data: s,
                error: null,
              }));
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async _verify(e) {
      let t = async () => {
        try {
          return await this._useSession(async (t) => {
            var n;
            let { data: r, error: i } = t;
            if (i)
              return this._returnResult({
                data: null,
                error: i,
              });
            let a = Object.assign(
                { challenge_id: e.challengeId },
                'webauthn' in e
                  ? {
                      webauthn: Object.assign(Object.assign({}, e.webauthn), {
                        credential_response:
                          e.webauthn.type === 'create'
                            ? serializeCredentialCreationResponse(e.webauthn.credential_response)
                            : serializeCredentialRequestResponse(e.webauthn.credential_response),
                      }),
                    }
                  : { code: e.code },
              ),
              { data: o, error: s } = await _request(
                this.fetch,
                'POST',
                `${this.url}/factors/${e.factorId}/verify`,
                {
                  body: a,
                  headers: this.headers,
                  jwt: r?.session?.access_token,
                },
              );
            return s
              ? this._returnResult({
                  data: null,
                  error: s,
                })
              : (await this._saveSession(
                  Object.assign({ expires_at: Math.round(Date.now() / 1e3) + o.expires_in }, o),
                ),
                await this._notifyAllSubscribers('MFA_CHALLENGE_VERIFIED', o),
                this._returnResult({
                  data: o,
                  error: s,
                }));
          });
        } catch (e) {
          if (isAuthError(e))
            return this._returnResult({
              data: null,
              error: e,
            });
          throw e;
        }
      };
      return this.lock == null ? t() : this._acquireLock(this.lockAcquireTimeout, t);
    }
    async _challenge(e) {
      let t = async () => {
        try {
          return await this._useSession(async (t) => {
            var n;
            let { data: r, error: i } = t;
            if (i)
              return this._returnResult({
                data: null,
                error: i,
              });
            let a = await _request(
              this.fetch,
              'POST',
              `${this.url}/factors/${e.factorId}/challenge`,
              {
                body: e,
                headers: this.headers,
                jwt: r?.session?.access_token,
              },
            );
            if (a.error) return a;
            let { data: o } = a;
            if (o.type !== 'webauthn')
              return {
                data: o,
                error: null,
              };
            switch (o.webauthn.type) {
              case 'create':
                return {
                  data: Object.assign(Object.assign({}, o), {
                    webauthn: Object.assign(Object.assign({}, o.webauthn), {
                      credential_options: Object.assign(
                        Object.assign({}, o.webauthn.credential_options),
                        {
                          publicKey: deserializeCredentialCreationOptions(
                            o.webauthn.credential_options.publicKey,
                          ),
                        },
                      ),
                    }),
                  }),
                  error: null,
                };
              case 'request':
                return {
                  data: Object.assign(Object.assign({}, o), {
                    webauthn: Object.assign(Object.assign({}, o.webauthn), {
                      credential_options: Object.assign(
                        Object.assign({}, o.webauthn.credential_options),
                        {
                          publicKey: deserializeCredentialRequestOptions(
                            o.webauthn.credential_options.publicKey,
                          ),
                        },
                      ),
                    }),
                  }),
                  error: null,
                };
            }
          });
        } catch (e) {
          if (isAuthError(e))
            return this._returnResult({
              data: null,
              error: e,
            });
          throw e;
        }
      };
      return this.lock == null ? t() : this._acquireLock(this.lockAcquireTimeout, t);
    }
    async _challengeAndVerify(e) {
      let { data: t, error: n } = await this._challenge({ factorId: e.factorId });
      return n
        ? this._returnResult({
            data: null,
            error: n,
          })
        : await this._verify({
            factorId: e.factorId,
            challengeId: t.id,
            code: e.code,
          });
    }
    async _listFactors() {
      var e;
      let {
        data: { user: t },
        error: n,
      } = await this.getUser();
      if (n)
        return {
          data: null,
          error: n,
        };
      let r = {
        all: [],
        phone: [],
        totp: [],
        webauthn: [],
      };
      for (let e of t?.factors ?? [])
        (r.all.push(e), e.status === 'verified' && r[e.factor_type].push(e));
      return {
        data: r,
        error: null,
      };
    }
    async _getAuthenticatorAssuranceLevel(e) {
      var t, n, r, i;
      if (e)
        try {
          let { payload: t } = decodeJWT(e),
            n = null;
          t.aal && (n = t.aal);
          let r = n,
            {
              data: { user: i },
              error: a,
            } = await this.getUser(e);
          if (a)
            return this._returnResult({
              data: null,
              error: a,
            });
          (i?.factors?.filter((e) => e.status === 'verified') ?? []).length > 0 && (r = 'aal2');
          let o = t.amr || [];
          return {
            data: {
              currentLevel: n,
              nextLevel: r,
              currentAuthenticationMethods: o,
            },
            error: null,
          };
        } catch (e) {
          if (isAuthError(e))
            return this._returnResult({
              data: null,
              error: e,
            });
          throw e;
        }
      let {
        data: { session: a },
        error: o,
      } = await this.getSession();
      if (o)
        return this._returnResult({
          data: null,
          error: o,
        });
      if (!a)
        return {
          data: {
            currentLevel: null,
            nextLevel: null,
            currentAuthenticationMethods: [],
          },
          error: null,
        };
      let { payload: s } = decodeJWT(a.access_token),
        c = null;
      s.aal && (c = s.aal);
      let l = c;
      (a.user.factors?.filter((e) => e.status === 'verified') ?? []).length > 0 && (l = 'aal2');
      let u = s.amr || [];
      return {
        data: {
          currentLevel: c,
          nextLevel: l,
          currentAuthenticationMethods: u,
        },
        error: null,
      };
    }
    async _getAuthorizationDetails(e) {
      try {
        return await this._useSession(async (t) => {
          let {
            data: { session: n },
            error: r,
          } = t;
          return r
            ? this._returnResult({
                data: null,
                error: r,
              })
            : n
              ? await _request(this.fetch, 'GET', `${this.url}/oauth/authorizations/${e}`, {
                  headers: this.headers,
                  jwt: n.access_token,
                  xform: (e) => ({
                    data: e,
                    error: null,
                  }),
                })
              : this._returnResult({
                  data: null,
                  error: new AuthSessionMissingError(),
                });
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async _approveAuthorization(e, t) {
      try {
        return await this._useSession(async (n) => {
          let {
            data: { session: r },
            error: i,
          } = n;
          if (i)
            return this._returnResult({
              data: null,
              error: i,
            });
          if (!r)
            return this._returnResult({
              data: null,
              error: new AuthSessionMissingError(),
            });
          let a = await _request(
            this.fetch,
            'POST',
            `${this.url}/oauth/authorizations/${e}/consent`,
            {
              headers: this.headers,
              jwt: r.access_token,
              body: { action: 'approve' },
              xform: (e) => ({
                data: e,
                error: null,
              }),
            },
          );
          return (
            a.data &&
              a.data.redirect_url &&
              isBrowser() &&
              !t?.skipBrowserRedirect &&
              window.location.assign(a.data.redirect_url),
            a
          );
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async _denyAuthorization(e, t) {
      try {
        return await this._useSession(async (n) => {
          let {
            data: { session: r },
            error: i,
          } = n;
          if (i)
            return this._returnResult({
              data: null,
              error: i,
            });
          if (!r)
            return this._returnResult({
              data: null,
              error: new AuthSessionMissingError(),
            });
          let a = await _request(
            this.fetch,
            'POST',
            `${this.url}/oauth/authorizations/${e}/consent`,
            {
              headers: this.headers,
              jwt: r.access_token,
              body: { action: 'deny' },
              xform: (e) => ({
                data: e,
                error: null,
              }),
            },
          );
          return (
            a.data &&
              a.data.redirect_url &&
              isBrowser() &&
              !t?.skipBrowserRedirect &&
              window.location.assign(a.data.redirect_url),
            a
          );
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async _listOAuthGrants() {
      try {
        return await this._useSession(async (e) => {
          let {
            data: { session: t },
            error: n,
          } = e;
          return n
            ? this._returnResult({
                data: null,
                error: n,
              })
            : t
              ? await _request(this.fetch, 'GET', `${this.url}/user/oauth/grants`, {
                  headers: this.headers,
                  jwt: t.access_token,
                  xform: (e) => ({
                    data: e,
                    error: null,
                  }),
                })
              : this._returnResult({
                  data: null,
                  error: new AuthSessionMissingError(),
                });
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async _revokeOAuthGrant(e) {
      try {
        return await this._useSession(async (t) => {
          let {
            data: { session: n },
            error: r,
          } = t;
          return r
            ? this._returnResult({
                data: null,
                error: r,
              })
            : n
              ? (await _request(this.fetch, 'DELETE', `${this.url}/user/oauth/grants`, {
                  headers: this.headers,
                  jwt: n.access_token,
                  query: { client_id: e.clientId },
                  noResolveJson: !0,
                }),
                {
                  data: {},
                  error: null,
                })
              : this._returnResult({
                  data: null,
                  error: new AuthSessionMissingError(),
                });
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async fetchJwk(e, t = { keys: [] }) {
      let n = t.keys.find((t) => t.kid === e);
      if (n) return n;
      let r = Date.now();
      if (((n = this.jwks.keys.find((t) => t.kid === e)), n && this.jwks_cached_at + 6e5 > r))
        return n;
      let { data: i, error: a } = await _request(
        this.fetch,
        'GET',
        `${this.url}/.well-known/jwks.json`,
        { headers: this.headers },
      );
      if (a) throw a;
      return !i.keys ||
        i.keys.length === 0 ||
        ((this.jwks = i), (this.jwks_cached_at = r), (n = i.keys.find((t) => t.kid === e)), !n)
        ? null
        : n;
    }
    async getClaims(e, t = {}) {
      try {
        let n = e;
        if (!n) {
          let { data: e, error: t } = await this.getSession();
          if (t || !e.session)
            return this._returnResult({
              data: null,
              error: t,
            });
          n = e.session.access_token;
        }
        let {
          header: r,
          payload: i,
          signature: a,
          raw: { header: o, payload: s },
        } = decodeJWT(n);
        if (!t?.allowExpired)
          try {
            validateExp(i.exp);
          } catch (e) {
            throw new AuthInvalidJwtError(e instanceof Error ? e.message : 'JWT validation failed');
          }
        let c =
          !r.alg ||
          r.alg.startsWith('HS') ||
          !r.kid ||
          !('crypto' in globalThis && 'subtle' in globalThis.crypto)
            ? null
            : await this.fetchJwk(r.kid, t?.keys ? { keys: t.keys } : t?.jwks);
        if (!c) {
          let { error: e } = await this.getUser(n);
          if (e) throw e;
          return {
            data: {
              claims: i,
              header: r,
              signature: a,
            },
            error: null,
          };
        }
        let l = getAlgorithm(r.alg),
          u = await crypto.subtle.importKey('jwk', c, l, !0, ['verify']);
        if (!(await crypto.subtle.verify(l, u, a, stringToUint8Array(`${o}.${s}`))))
          throw new AuthInvalidJwtError('Invalid JWT signature');
        return {
          data: {
            claims: i,
            header: r,
            signature: a,
          },
          error: null,
        };
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async signInWithPasskey(e) {
      var t, n, r;
      assertPasskeyExperimentalEnabled(this.experimental);
      try {
        if (!browserSupportsWebAuthn())
          return this._returnResult({
            data: null,
            error: new AuthUnknownError('Browser does not support WebAuthn', null),
          });
        let { data: t, error: n } = await this._startPasskeyAuthentication({
          options: { captchaToken: e?.options?.captchaToken },
        });
        if (n || !t)
          return this._returnResult({
            data: null,
            error: n,
          });
        let { data: r, error: i } = await getCredential({
          publicKey: deserializeCredentialRequestOptions(t.options),
          signal: e?.options?.signal ?? webAuthnAbortService.createNewAbortSignal(),
        });
        if (i || !r)
          return this._returnResult({
            data: null,
            error: i ?? new AuthUnknownError('WebAuthn ceremony failed', null),
          });
        let a = serializeCredentialRequestResponse(r);
        return this._verifyPasskeyAuthentication({
          challengeId: t.challenge_id,
          credential: a,
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async registerPasskey(e) {
      var t, n;
      assertPasskeyExperimentalEnabled(this.experimental);
      try {
        if (!browserSupportsWebAuthn())
          return this._returnResult({
            data: null,
            error: new AuthUnknownError('Browser does not support WebAuthn', null),
          });
        let { data: t, error: n } = await this._startPasskeyRegistration();
        if (n || !t)
          return this._returnResult({
            data: null,
            error: n,
          });
        let { data: r, error: i } = await createCredential({
          publicKey: deserializeCredentialCreationOptions(t.options),
          signal: e?.options?.signal ?? webAuthnAbortService.createNewAbortSignal(),
        });
        if (i || !r)
          return this._returnResult({
            data: null,
            error: i ?? new AuthUnknownError('WebAuthn ceremony failed', null),
          });
        let a = serializeCredentialCreationResponse(r);
        return this._verifyPasskeyRegistration({
          challengeId: t.challenge_id,
          credential: a,
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async _startPasskeyRegistration() {
      assertPasskeyExperimentalEnabled(this.experimental);
      try {
        return await this._useSession(async (e) => {
          let {
            data: { session: t },
            error: n,
          } = e;
          if (n)
            return this._returnResult({
              data: null,
              error: n,
            });
          if (!t)
            return this._returnResult({
              data: null,
              error: new AuthSessionMissingError(),
            });
          let { data: r, error: i } = await _request(
            this.fetch,
            'POST',
            `${this.url}/passkeys/registration/options`,
            {
              headers: this.headers,
              jwt: t.access_token,
              body: {},
            },
          );
          return i
            ? this._returnResult({
                data: null,
                error: i,
              })
            : this._returnResult({
                data: r,
                error: null,
              });
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async _verifyPasskeyRegistration(e) {
      assertPasskeyExperimentalEnabled(this.experimental);
      try {
        return await this._useSession(async (t) => {
          let {
            data: { session: n },
            error: r,
          } = t;
          if (r)
            return this._returnResult({
              data: null,
              error: r,
            });
          if (!n)
            return this._returnResult({
              data: null,
              error: new AuthSessionMissingError(),
            });
          let { data: i, error: a } = await _request(
            this.fetch,
            'POST',
            `${this.url}/passkeys/registration/verify`,
            {
              headers: this.headers,
              jwt: n.access_token,
              body: {
                challenge_id: e.challengeId,
                credential: e.credential,
              },
            },
          );
          return a
            ? this._returnResult({
                data: null,
                error: a,
              })
            : this._returnResult({
                data: i,
                error: null,
              });
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async _startPasskeyAuthentication(e) {
      var t;
      assertPasskeyExperimentalEnabled(this.experimental);
      try {
        let { data: t, error: n } = await _request(
          this.fetch,
          'POST',
          `${this.url}/passkeys/authentication/options`,
          {
            headers: this.headers,
            body: { gotrue_meta_security: { captcha_token: e?.options?.captchaToken } },
          },
        );
        return n
          ? this._returnResult({
              data: null,
              error: n,
            })
          : this._returnResult({
              data: t,
              error: null,
            });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async _verifyPasskeyAuthentication(e) {
      assertPasskeyExperimentalEnabled(this.experimental);
      try {
        let { data: t, error: n } = await _request(
          this.fetch,
          'POST',
          `${this.url}/passkeys/authentication/verify`,
          {
            headers: this.headers,
            body: {
              challenge_id: e.challengeId,
              credential: e.credential,
            },
            xform: _sessionResponse,
          },
        );
        return n
          ? this._returnResult({
              data: null,
              error: n,
            })
          : (t.session &&
              (await this._saveSession(t.session),
              await this._notifyAllSubscribers('SIGNED_IN', t.session)),
            this._returnResult({
              data: t,
              error: null,
            }));
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async _listPasskeys() {
      assertPasskeyExperimentalEnabled(this.experimental);
      try {
        return await this._useSession(async (e) => {
          let {
            data: { session: t },
            error: n,
          } = e;
          if (n)
            return this._returnResult({
              data: null,
              error: n,
            });
          if (!t)
            return this._returnResult({
              data: null,
              error: new AuthSessionMissingError(),
            });
          let { data: r, error: i } = await _request(this.fetch, 'GET', `${this.url}/passkeys`, {
            headers: this.headers,
            jwt: t.access_token,
            xform: (e) => ({
              data: e,
              error: null,
            }),
          });
          return i
            ? this._returnResult({
                data: null,
                error: i,
              })
            : this._returnResult({
                data: r,
                error: null,
              });
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async _updatePasskey(e) {
      assertPasskeyExperimentalEnabled(this.experimental);
      try {
        return await this._useSession(async (t) => {
          let {
            data: { session: n },
            error: r,
          } = t;
          if (r)
            return this._returnResult({
              data: null,
              error: r,
            });
          if (!n)
            return this._returnResult({
              data: null,
              error: new AuthSessionMissingError(),
            });
          let { data: i, error: a } = await _request(
            this.fetch,
            'PATCH',
            `${this.url}/passkeys/${e.passkeyId}`,
            {
              headers: this.headers,
              jwt: n.access_token,
              body: { friendly_name: e.friendlyName },
            },
          );
          return a
            ? this._returnResult({
                data: null,
                error: a,
              })
            : this._returnResult({
                data: i,
                error: null,
              });
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
    async _deletePasskey(e) {
      assertPasskeyExperimentalEnabled(this.experimental);
      try {
        return await this._useSession(async (t) => {
          let {
            data: { session: n },
            error: r,
          } = t;
          if (r)
            return this._returnResult({
              data: null,
              error: r,
            });
          if (!n)
            return this._returnResult({
              data: null,
              error: new AuthSessionMissingError(),
            });
          let { error: i } = await _request(
            this.fetch,
            'DELETE',
            `${this.url}/passkeys/${e.passkeyId}`,
            {
              headers: this.headers,
              jwt: n.access_token,
              noResolveJson: !0,
            },
          );
          return i
            ? this._returnResult({
                data: null,
                error: i,
              })
            : this._returnResult({
                data: null,
                error: null,
              });
        });
      } catch (e) {
        if (isAuthError(e))
          return this._returnResult({
            data: null,
            error: e,
          });
        throw e;
      }
    }
  };
GoTrueClient.nextInstanceID = {};
//#endregion
//#region node_modules/@supabase/auth-js/dist/module/AuthClient.js
var AuthClient = GoTrueClient,
  version = '2.112.3',
  JS_ENV = '',
  JS_RUNTIME_VERSION;
if (typeof Deno < 'u') {
  var _Deno$version;
  ((JS_ENV = 'deno'), (JS_RUNTIME_VERSION = Deno.version?.deno));
} else if (typeof document < 'u') JS_ENV = 'web';
else if (typeof navigator < 'u' && navigator.product === 'ReactNative') JS_ENV = 'react-native';
else {
  var _process$version;
  JS_ENV = 'node';
  let e = globalThis.process;
  JS_RUNTIME_VERSION =
    e == null || (_process$version = e.version) == null
      ? void 0
      : _process$version.replace(/^v/, '');
}
var _runtimeMeta = [`runtime=${JS_ENV}`];
JS_RUNTIME_VERSION && _runtimeMeta.push(`runtime-version=${JS_RUNTIME_VERSION}`);
var DEFAULT_GLOBAL_OPTIONS = {
    headers: { 'X-Client-Info': `supabase-js/${version}; ${_runtimeMeta.join('; ')}` },
  },
  DEFAULT_DB_OPTIONS = { schema: 'public' },
  DEFAULT_AUTH_OPTIONS = {
    autoRefreshToken: !0,
    persistSession: !0,
    detectSessionInUrl: !0,
    flowType: 'implicit',
  },
  DEFAULT_REALTIME_OPTIONS = {},
  DEFAULT_TRACE_PROPAGATION_OPTIONS = {
    enabled: !1,
    respectSamplingDecision: !0,
  };
function parseTraceParent(e) {
  if (!e || typeof e != 'string') return null;
  let t = e.split('-');
  if (t.length !== 4) return null;
  let [n, r, i, a] = t;
  if (n.length !== 2 || r.length !== 32 || i.length !== 16 || a.length !== 2) return null;
  let o = /^[0-9a-f]+$/i;
  return !o.test(n) ||
    !o.test(r) ||
    !o.test(i) ||
    !o.test(a) ||
    r === '00000000000000000000000000000000' ||
    i === '0000000000000000'
    ? null
    : {
        version: n,
        traceId: r,
        parentId: i,
        traceFlags: a,
        isSampled: (parseInt(a, 16) & 1) == 1,
      };
}
function shouldPropagateToTarget(e, t) {
  if (!e || !t || t.length === 0) return !1;
  let n;
  if (e instanceof URL) n = e;
  else
    try {
      n = new URL(e);
    } catch {
      return !1;
    }
  for (let e of t)
    try {
      if (typeof e == 'string') {
        if (matchStringTarget(n.hostname, e)) return !0;
      } else if (e instanceof RegExp) {
        if (e.test(n.hostname)) return !0;
      } else if (typeof e == 'function' && e(n)) return !0;
    } catch {
      continue;
    }
  return !1;
}
function matchStringTarget(e, t) {
  if (t === e) return !0;
  if (t.startsWith('*.')) {
    let n = t.slice(2);
    if (e.endsWith(n) && (e === n || e.endsWith('.' + n))) return !0;
  }
  return !1;
}
function getDefaultPropagationTargets(e) {
  let t = [];
  try {
    let n = new URL(e);
    t.push(n.hostname);
  } catch {}
  return (t.push('*.supabase.co', '*.supabase.in'), t.push('localhost', '127.0.0.1', '[::1]'), t);
}
function _typeof(e) {
  '@babel/helpers - typeof';
  return (
    (_typeof =
      typeof Symbol == 'function' && typeof Symbol.iterator == 'symbol'
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == 'function' &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? 'symbol'
              : typeof e;
          }),
    _typeof(e)
  );
}
function toPrimitive(e, t) {
  if (_typeof(e) != 'object' || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || 'default');
    if (_typeof(r) != 'object') return r;
    throw TypeError('@@toPrimitive must return a primitive value.');
  }
  return (t === 'string' ? String : Number)(e);
}
function toPropertyKey(e) {
  var t = toPrimitive(e, 'string');
  return _typeof(t) == 'symbol' ? t : t + '';
}
function _defineProperty(e, t, n) {
  return (
    (t = toPropertyKey(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function ownKeys(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function _objectSpread2(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ownKeys(Object(n), !0).forEach(function (t) {
          _defineProperty(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ownKeys(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
var resolveFetch = (e) => (e ? (...t) => e(...t) : (...e) => fetch(...e)),
  resolveHeadersConstructor = () => Headers,
  isNewApiKey = (e) => e.startsWith('sb_publishable_') || e.startsWith('sb_secret_'),
  TEMP_KEY_PREFIX = 'sb_temp_',
  warnedKeySubtypes = /* @__PURE__ */ new Set(),
  checkApiKeyFormat = (e) => {
    var t, n;
    if (!e.startsWith('sb_') || isNewApiKey(e) || e.startsWith(TEMP_KEY_PREFIX)) return;
    let r = e.match(/^sb_[a-zA-Z0-9]+_/)?.[0] ?? 'unknown';
    warnedKeySubtypes.has(r) ||
      (warnedKeySubtypes.add(r),
      console.warn(
        '@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type.',
      ));
  },
  fetchWithAuth = (e, t, n, r, i, a) => {
    let o = resolveFetch(r),
      s = resolveHeadersConstructor(),
      c = i?.enabled === !0,
      l = i?.respectSamplingDecision !== !1,
      u = c ? getDefaultPropagationTargets(t) : null,
      d = !(a?.omitApiKeyAsBearer && isNewApiKey(e));
    return async (t, r) => {
      let i = await n(),
        a = new s(r?.headers);
      if ((a.has('apikey') || a.set('apikey', e), !a.has('Authorization'))) {
        let t = i ?? (d ? e : null);
        t && a.set('Authorization', `Bearer ${t}`);
      }
      if (u) {
        let e = getTraceHeaders(t, u, l);
        e &&
          (e.traceparent && !a.has('traceparent') && a.set('traceparent', e.traceparent),
          e.tracestate && !a.has('tracestate') && a.set('tracestate', e.tracestate),
          e.baggage && !a.has('baggage') && a.set('baggage', e.baggage));
      }
      return o(t, _objectSpread2(_objectSpread2({}, r), {}, { headers: a }));
    };
  },
  warnedMissingTracingRuntime = !1,
  warnedNonW3CPropagator = !1;
function getTraceHeaders(e, t, n) {
  let r = getTraceContextExtractor();
  if (!r)
    return (
      warnedMissingTracingRuntime ||
        ((warnedMissingTracingRuntime = !0),
        console.warn(
          "@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.",
        )),
      null
    );
  if (!shouldPropagateToTarget(typeof e == 'string' || e instanceof URL ? e : e.url, t))
    return null;
  let i = r();
  if (!i || !i.traceparent) {
    var a;
    if (i != null && (a = i.carrierKeys) != null && a.length && !warnedNonW3CPropagator) {
      warnedNonW3CPropagator = !0;
      let e = i.carrierKeys.includes('sentry-trace')
        ? ' Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it.'
        : ' Configure your tracing SDK to emit W3C trace context on outgoing requests.';
      console.warn(
        `@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${i.carrierKeys.join(', ')}] and no W3C traceparent header, so trace headers will not be attached.` +
          e,
      );
    }
    return null;
  }
  if (n) {
    let e = parseTraceParent(i.traceparent);
    if (e && !e.isSampled) return { traceparent: i.traceparent };
  }
  return i;
}
function normalizeTracePropagation(e) {
  return typeof e == 'boolean' ? { enabled: e } : e;
}
function ensureTrailingSlash(e) {
  return e.endsWith('/') ? e : e + '/';
}
function applySettingDefaults(e, t) {
  var n, r, i, a, o, s;
  let { db: c, auth: l, realtime: u, global: d } = e,
    { db: f, auth: p, realtime: h, global: g } = t,
    v = normalizeTracePropagation(e.tracePropagation),
    C = normalizeTracePropagation(t.tracePropagation),
    D = {
      db: _objectSpread2(_objectSpread2({}, f), c),
      auth: _objectSpread2(_objectSpread2({}, p), l),
      realtime: _objectSpread2(_objectSpread2({}, h), u),
      storage: {},
      global: _objectSpread2(
        _objectSpread2(_objectSpread2({}, g), d),
        {},
        { headers: _objectSpread2(_objectSpread2({}, g?.headers ?? {}), d?.headers ?? {}) },
      ),
      tracePropagation: {
        enabled: v?.enabled ?? C?.enabled ?? !1,
        respectSamplingDecision: v?.respectSamplingDecision ?? C?.respectSamplingDecision ?? !0,
      },
      accessToken: async () => '',
    };
  return (e.accessToken ? (D.accessToken = e.accessToken) : delete D.accessToken, D);
}
function validateSupabaseUrl(e) {
  let t = e?.trim();
  if (!t) throw Error('supabaseUrl is required.');
  if (!t.match(/^https?:\/\//i))
    throw Error('Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.');
  try {
    return new URL(ensureTrailingSlash(t));
  } catch {
    throw Error('Invalid supabaseUrl: Provided URL is malformed.');
  }
}
var SupabaseAuthClient = class extends AuthClient {
    constructor(e) {
      super(e);
    }
  },
  SupabaseClient = class {
    constructor(e, t, n) {
      var r, i;
      ((this.supabaseUrl = e), (this.supabaseKey = t));
      let a = validateSupabaseUrl(e);
      if (!t) throw Error('supabaseKey is required.');
      (checkApiKeyFormat(t),
        (this.realtimeUrl = new URL('realtime/v1', a)),
        (this.realtimeUrl.protocol = this.realtimeUrl.protocol.replace('http', 'ws')),
        (this.authUrl = new URL('auth/v1', a)),
        (this.storageUrl = new URL('storage/v1', a)),
        (this.functionsUrl = new URL('functions/v1', a)));
      let o = `sb-${a.hostname.split('.')[0]}-auth-token`,
        s = {
          db: DEFAULT_DB_OPTIONS,
          realtime: DEFAULT_REALTIME_OPTIONS,
          auth: _objectSpread2(_objectSpread2({}, DEFAULT_AUTH_OPTIONS), {}, { storageKey: o }),
          global: DEFAULT_GLOBAL_OPTIONS,
          tracePropagation: DEFAULT_TRACE_PROPAGATION_OPTIONS,
        },
        c = applySettingDefaults(n ?? {}, s);
      if (
        ((this.settings = c),
        (this.storageKey = c.auth.storageKey ?? ''),
        (this.headers = c.global.headers ?? {}),
        c.accessToken)
      )
        ((this.accessToken = c.accessToken),
          (this.auth = new Proxy(
            {},
            {
              get: (e, t) => {
                throw Error(
                  `@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(t)} is not possible`,
                );
              },
            },
          )));
      else {
        var l;
        this.auth = this._initSupabaseAuthClient(c.auth ?? {}, this.headers, c.global.fetch);
      }
      ((this.fetch = fetchWithAuth(
        t,
        e,
        this._getSessionToken.bind(this),
        c.global.fetch,
        c.tracePropagation,
      )),
        (this.functionsFetch = fetchWithAuth(
          t,
          e,
          this._getSessionToken.bind(this),
          c.global.fetch,
          c.tracePropagation,
          { omitApiKeyAsBearer: !0 },
        )),
        (this.realtime = this._initRealtimeClient(
          _objectSpread2(
            {
              headers: this.headers,
              accessToken: this._getAccessToken.bind(this),
              fetch: this.fetch,
            },
            c.realtime,
          ),
        )),
        this.accessToken &&
          Promise.resolve(this.accessToken())
            .then((e) => this.realtime.setAuth(e))
            .catch((e) => console.warn('Failed to set initial Realtime auth token:', e)),
        (this.rest = new PostgrestClient(new URL('rest/v1', a).href, {
          headers: this.headers,
          schema: c.db.schema,
          fetch: this.fetch,
          timeout: c.db.timeout,
          urlLengthLimit: c.db.urlLengthLimit,
          retry: c.db.retry,
        })),
        (this.storage = new StorageClient(
          this.storageUrl.href,
          this.headers,
          this.fetch,
          n?.storage,
        )),
        c.accessToken || this._listenForAuthEvents());
    }
    get functions() {
      return new FunctionsClient(this.functionsUrl.href, {
        headers: this.headers,
        customFetch: this.functionsFetch,
      });
    }
    from(e) {
      return this.rest.from(e);
    }
    schema(e) {
      return this.rest.schema(e);
    }
    rpc(
      e,
      t = {},
      n = {
        head: !1,
        get: !1,
        count: void 0,
      },
    ) {
      return this.rest.rpc(e, t, n);
    }
    channel(e, t = { config: {} }) {
      return this.realtime.channel(e, t);
    }
    getChannels() {
      return this.realtime.getChannels();
    }
    removeChannel(e) {
      return this.realtime.removeChannel(e);
    }
    removeAllChannels() {
      return this.realtime.removeAllChannels();
    }
    async _getSessionToken() {
      var e = this,
        t,
        n;
      if (e.accessToken) return await e.accessToken();
      let { data: r } = await e.auth.getSession();
      return r.session?.access_token ?? null;
    }
    async _getAccessToken() {
      var e = this,
        t;
      return (await e._getSessionToken()) ?? e.supabaseKey;
    }
    _initSupabaseAuthClient(
      {
        autoRefreshToken: e,
        persistSession: t,
        detectSessionInUrl: n,
        storage: r,
        userStorage: i,
        storageKey: a,
        flowType: o,
        lock: s,
        debug: c,
        throwOnError: l,
        experimental: u,
        lockAcquireTimeout: d,
        skipAutoInitialize: f,
      },
      p,
      h,
    ) {
      let g = {
        Authorization: `Bearer ${this.supabaseKey}`,
        apikey: `${this.supabaseKey}`,
      };
      return new SupabaseAuthClient({
        url: this.authUrl.href,
        headers: _objectSpread2(_objectSpread2({}, g), p),
        storageKey: a,
        autoRefreshToken: e,
        persistSession: t,
        detectSessionInUrl: n,
        storage: r,
        userStorage: i,
        flowType: o,
        lock: s,
        debug: c,
        throwOnError: l,
        experimental: u,
        fetch: h,
        lockAcquireTimeout: d,
        skipAutoInitialize: f,
        hasCustomAuthorizationHeader: Object.keys(this.headers).some(
          (e) => e.toLowerCase() === 'authorization',
        ),
      });
    }
    _initRealtimeClient(e) {
      return new RealtimeClient(
        this.realtimeUrl.href,
        _objectSpread2(
          _objectSpread2({}, e),
          {},
          { params: _objectSpread2(_objectSpread2({}, { apikey: this.supabaseKey }), e?.params) },
        ),
      );
    }
    _listenForAuthEvents() {
      return this.auth.onAuthStateChange((e, t) => {
        this._handleTokenChanged(e, 'CLIENT', t?.access_token);
      });
    }
    _handleTokenChanged(e, t, n) {
      (e === 'TOKEN_REFRESHED' || e === 'SIGNED_IN' || e === 'INITIAL_SESSION') &&
      this.changedAccessToken !== n
        ? ((this.changedAccessToken = n), this.realtime.setAuth(n))
        : e === 'SIGNED_OUT' &&
          (this.realtime.setAuth(),
          t == 'STORAGE' && this.auth.signOut(),
          (this.changedAccessToken = void 0));
    }
  },
  createClient = (e, t, n) => new SupabaseClient(e, t, n);
function shouldShowDeprecationWarning() {
  if (typeof window < 'u' || globalThis.Deno !== void 0) return !1;
  let e = globalThis.process;
  if (!e) return !1;
  let t = e.version;
  if (t == null) return !1;
  let n = t.match(/^v(\d+)\./);
  return n ? parseInt(n[1], 10) <= 20 : !1;
}
shouldShowDeprecationWarning() &&
  console.warn(
    '⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715',
  );
//#endregion
//#region electron/services/supabase.service.ts
var supabaseUrl = process.env.SUPABASE_URL || 'https://placeholder-url.supabase.co',
  supabaseKey = process.env.SUPABASE_ANON_KEY || 'placeholder-key',
  SupabaseDataSource = class {
    client;
    constructor() {
      this.client = createClient(supabaseUrl, supabaseKey);
    }
    getClient() {
      return this.client;
    }
    async signInWithPassword(e, t) {
      return await this.client.auth.signInWithPassword({
        email: e,
        password: t,
      });
    }
  },
  supabaseDataSource = new SupabaseDataSource(),
  ConnectivityService = class extends EventEmitter {
    _isOnline = !1;
    intervalId = null;
    constructor() {
      (super(), this.startChecking());
    }
    get isOnline() {
      return this._isOnline;
    }
    startChecking() {
      this.intervalId = setInterval(async () => {
        try {
          let e = new AbortController(),
            t = setTimeout(() => e.abort(), 3e3);
          (await fetch('https://1.1.1.1', {
            mode: 'no-cors',
            signal: e.signal,
          }),
            clearTimeout(t),
            this._isOnline || ((this._isOnline = !0), this.emit('online')));
        } catch {
          this._isOnline && ((this._isOnline = !1), this.emit('offline'));
        }
      }, 5e3);
    }
    stopChecking() {
      this.intervalId && clearInterval(this.intervalId);
    }
  },
  connectivityService = new ConnectivityService();
//#endregion
export {
  __exportAll as a,
  prisma_exports as i,
  supabaseDataSource as n,
  prisma as r,
  connectivityService as t,
};
