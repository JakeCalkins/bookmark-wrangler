// Domain-to-category lookup database
// Maps common domains to taxonomy categories for fast pre-classification

export interface DomainEntry {
  category: string;
  subcategories: string[];
}

const db = new Map<string, DomainEntry>();

// Helper to register multiple domains under the same category
function add(category: string, subcategories: string[], ...domains: string[]) {
  const entry: DomainEntry = { category, subcategories };
  for (const d of domains) db.set(d, entry);
}

// ============================================================================
// Technology
// ============================================================================

// Version control and code hosting
add('Technology', ['Programming', 'Open Source'], 'github.com', 'gitlab.com', 'bitbucket.org', 'codeberg.org', 'sr.ht', 'gitea.io', 'gitea.com', 'gogs.io', 'sourcehut.org', 'launchpad.net', 'sourceforge.net', 'savannah.gnu.org');

// Coding practice and challenges
add('Technology', ['Programming'], 'stackoverflow.com', 'stackexchange.com', 'codepen.io', 'codesandbox.io', 'replit.com', 'jsfiddle.net', 'leetcode.com', 'hackerrank.com', 'codewars.com', 'exercism.org', 'adventofcode.com', 'topcoder.com', 'codeforces.com', 'atcoder.jp', 'projecteuler.net', 'neetcode.io', 'algoexpert.io', 'interviewbit.com', 'codechef.com', 'kattis.com', 'spoj.com', 'dmoj.ca', 'cses.fi', 'open.kattis.com', 'rosettacode.org');

// Web frameworks and libraries
add('Technology', ['Web Dev'], 'reactjs.org', 'react.dev', 'vuejs.org', 'angular.io', 'angular.dev', 'svelte.dev', 'nextjs.org', 'nuxt.com', 'remix.run', 'astro.build', 'gatsbyjs.com', 'solidjs.com', 'htmx.org', 'jquery.com', 'preactjs.com', 'qwik.dev', 'lit.dev', 'alpinejs.dev', 'stimulusjs.org', 'stenciljs.com', 'mithril.js.org', 'markojs.com', 'inferno-js.org', 'hyperapp.dev', 'ember-cli.com', 'emberjs.com');
add('Technology', ['Web Dev'], 'expressjs.com', 'fastify.io', 'nestjs.com', 'koajs.com', 'hapi.dev', 'adonisjs.com', 'feathersjs.com', 'strapi.io', 'keystonejs.com', 'redwoodjs.com', 'blitzjs.com', 'trpc.io', 'hono.dev', 'elysia.dev');
add('Technology', ['Web Dev'], 'deno.land', 'deno.com', 'bun.sh', 'nodejs.org', 'socket.io', 'webpack.js.org', 'vitejs.dev', 'parceljs.org', 'rollupjs.org', 'esbuild.github.io', 'turbo.build', 'swc.rs', 'rome.tools', 'biomejs.dev', 'oxc-project.github.io');

// CSS frameworks and tools
add('Technology', ['Web Dev', 'CSS'], 'tailwindcss.com', 'getbootstrap.com', 'sass-lang.com', 'cssbattle.dev', 'css-tricks.com', 'bulma.io', 'materializecss.com', 'chakra-ui.com', 'mantine.dev', 'radix-ui.com', 'headlessui.com', 'daisyui.com', 'shadcn.com', 'ui.shadcn.com', 'open-props.style', 'pico.css', 'milligram.io', 'purecss.io', 'tachyons.io', 'windicss.org', 'unocss.dev', 'pandacss.com', 'vanilla-extract.style', 'stitches.dev', 'styled-components.com', 'emotion.sh', 'postcss.org', 'stylelint.io', 'less.js.org');

// Programming languages
add('Technology', ['Programming'], 'python.org', 'rust-lang.org', 'go.dev', 'typescriptlang.org', 'swift.org', 'kotlinlang.org', 'ruby-lang.org', 'elixir-lang.org', 'haskell.org', 'clojure.org', 'ziglang.org', 'nim-lang.org', 'crystal-lang.org', 'vlang.io', 'gleam.run', 'ocaml.org', 'fsharp.org', 'scala-lang.org', 'erlang.org', 'lua.org', 'julialang.org', 'r-project.org', 'perl.org', 'php.net', 'dart.dev', 'groovy-lang.org', 'racket-lang.org', 'raku.org', 'fortran-lang.org', 'coffeescript.org', 'purescript.org', 'elm-lang.org', 'idris-lang.org', 'lean-lang.org', 'agda.readthedocs.io', 'assembly.com', 'cppreference.com', 'isocpp.org', 'open-std.org', 'openjdk.org', 'oracle.com/java');

// Documentation
add('Technology', ['Programming', 'Documentation'], 'developer.mozilla.org', 'devdocs.io', 'docs.rs', 'pkg.go.dev', 'rubydoc.info', 'javadoc.io', 'docs.python.org', 'docs.oracle.com', 'learn.microsoft.com', 'cplusplus.com', 'en.cppreference.com', 'man7.org', 'linux.die.net', 'ss64.com', 'explainshell.com', 'tldr.sh', 'cheat.sh', 'dash.plotly.com', 'zealdocs.org');

// DevOps and CI/CD
add('Technology', ['DevOps', 'Cloud'], 'docker.com', 'kubernetes.io', 'helm.sh', 'terraform.io', 'ansible.com', 'jenkins.io', 'circleci.com', 'travis-ci.com', 'github.io', 'argo-cd.readthedocs.io', 'argocd.io', 'fluxcd.io', 'tekton.dev', 'drone.io', 'buildkite.com', 'semaphoreci.com', 'harness.io', 'spacelift.io', 'pulumi.com', 'crossplane.io', 'podman.io', 'containerd.io', 'cri-o.io', 'rke2.io', 'rancher.com', 'k3s.io', 'nomadproject.io', 'consul.io', 'vault.io', 'packer.io', 'vagrantup.com', 'chef.io', 'puppet.com', 'saltproject.io');

// Cloud providers and platforms
add('Technology', ['Cloud'], 'aws.amazon.com', 'cloud.google.com', 'azure.microsoft.com', 'digitalocean.com', 'linode.com', 'vultr.com', 'fly.io', 'railway.app', 'render.com', 'supabase.com', 'firebase.google.com', 'planetscale.com', 'neon.tech', 'upstash.com', 'convex.dev', 'turso.tech', 'cockroachlabs.com', 'aiven.io', 'timescale.com', 'singlestore.com', 'crunchy-data.com', 'tembo.io', 'xata.io');
add('Technology', ['Cloud', 'Web Dev'], 'vercel.com', 'netlify.com', 'heroku.com', 'pages.dev', 'surge.sh', 'workers.dev', 'deta.space', 'glitch.com', 'repl.co', 'begin.com', 'adaptable.io', 'cyclic.sh', 'koyeb.com', 'northflank.com', 'back4app.com');

// Databases
add('Technology', ['Databases'], 'postgresql.org', 'mysql.com', 'mongodb.com', 'redis.io', 'sqlite.org', 'sqlitetutorial.net', 'couchdb.apache.org', 'elastic.co', 'neo4j.com', 'cockroachlabs.com', 'mariadb.org', 'cassandra.apache.org', 'scylladb.com', 'influxdata.com', 'questdb.io', 'clickhouse.com', 'duckdb.org', 'surrealdb.com', 'fauna.com', 'rethinkdb.com', 'arangodb.com', 'dgraph.io', 'memcached.org', 'valkey.io', 'dragonfly.io', 'keydb.dev', 'etcd.io', 'foundationdb.org', 'vitess.io', 'tidb.io', 'yugabyte.com');

// Linux and operating systems
add('Technology', ['Linux', 'Open Source'], 'linux.org', 'kernel.org', 'ubuntu.com', 'archlinux.org', 'fedoraproject.org', 'debian.org', 'nixos.org', 'gentoo.org', 'opensuse.org', 'linuxmint.com', 'pop.system76.com', 'manjaro.org', 'endeavouros.com', 'elementary.io', 'zorin.com', 'solus-project.com', 'voidlinux.org', 'alpinelinux.org', 'guix.gnu.org', 'clearlinux.org', 'slackware.com', 'freebsd.org', 'openbsd.org', 'netbsd.org', 'dragonflybsd.org', 'haiku-os.org', 'redox-os.org', 'serenityos.org', 'qubes-os.org', 'whonix.org', 'tails.net');

// Networking
add('Technology', ['Networking'], 'cloudflare.com', 'nginx.com', 'nginx.org', 'apache.org', 'letsencrypt.org', 'openvpn.net', 'wireguard.com', 'tailscale.com', 'zerotier.com', 'nebula.defined.net', 'headscale.net', 'traefik.io', 'caddyserver.com', 'haproxy.org', 'envoyproxy.io', 'istio.io', 'linkerd.io', 'cilium.io', 'calico.org', 'coredns.io', 'bind9.net', 'knot-dns.cz', 'unbound.net', 'dnscrypt.info', 'quad9.net', 'opendns.com', 'netbird.io', 'firezone.dev');

// Hardware and electronics
add('Technology', ['Hardware'], 'arduino.cc', 'raspberrypi.com', 'raspberrypi.org', 'adafruit.com', 'sparkfun.com', 'system76.com', 'framework.computer', 'pine64.org', 'olimex.com', 'seeedstudio.com', 'digikey.com', 'mouser.com', 'arrow.com', 'element14.com', 'hackaday.io', 'eevblog.com', 'arstechnica.com', 'anandtech.com', 'tomshardware.com', 'servethehome.com', 'level1techs.com', 'notebookcheck.net', 'rtings.com');

// Software and package managers
add('Technology', ['Software'], 'brew.sh', 'chocolatey.org', 'winget.run', 'flathub.org', 'snapcraft.io', 'appimage.org', 'scoop.sh', 'nix.dev', 'nixpkgs.org', 'repology.org', 'pkgs.org', 'archlinux.org/packages', 'formulae.brew.sh', 'cask.sh');

// APIs and integration
add('Technology', ['APIs'], 'postman.com', 'swagger.io', 'graphql.org', 'grpc.io', 'rapidapi.com', 'insomnia.rest', 'httpie.io', 'hoppscotch.io', 'stoplight.io', 'apiary.io', 'apidog.com', 'paw.cloud', 'webhooks.dev', 'ngrok.com', 'localtunnel.me', 'smee.io', 'requestbin.com', 'webhook.site', 'jsonplaceholder.typicode.com', 'reqres.in', 'httpbin.org', 'mockapi.io');

// Self-hosting
add('Technology', ['Self Hosting'], 'selfhosted.show', 'linuxserver.io', 'truenas.com', 'proxmox.com', 'unraid.net', 'home-assistant.io', 'pi-hole.net', 'adguard-dns.io', 'jellyfin.org', 'plex.tv', 'emby.media', 'nextcloud.com', 'owncloud.com', 'syncthing.net', 'seafile.com', 'gitea.com', 'forgejo.org', 'minio.io', 'portainer.io', 'yacht.sh', 'casaos.io', 'umbrel.com', 'yunohost.org', 'sandstorm.io', 'cloudron.io', 'coolify.io', 'dokku.com', 'caprover.com', 'paperless-ngx.com', 'immich.app', 'photoprism.app', 'audiobookshelf.org', 'calibre-web.github.io', 'freshrss.org', 'miniflux.app', 'tt-rss.org', 'wallabag.org', 'linkding.link', 'mealie.io', 'tandoor.dev', 'grocy.info', 'firefly-iii.org', 'actual-budget.com', 'healthchecks.io', 'uptime-kuma.github.io', 'changedetection.io', 'ntfy.sh', 'gotify.net', 'apprise.io', 'homarr.dev', 'homer-demo.netlify.app', 'dashy.to', 'organizr.app', 'heimdall.site');

// Mobile development
add('Technology', ['Mobile'], 'developer.apple.com', 'developer.android.com', 'flutter.dev', 'reactnative.dev', 'expo.dev', 'ionic.io', 'capacitorjs.com', 'nativescript.org', 'tauri.app', 'electronjs.org', 'electron.build', 'appwrite.io', 'onesignal.com', 'testflight.apple.com', 'appcenter.ms', 'fastlane.tools', 'cocoapods.org', 'swiftpackageindex.com');

// CLI and terminal tools
add('Technology', ['CLI Tools'], 'iterm2.com', 'warp.dev', 'fig.io', 'ohmyz.sh', 'starship.rs', 'alacritty.org', 'kitty.readthedocs.io', 'wezfurlong.org', 'hyper.is', 'tabby.sh', 'zellij.dev', 'tmux.github.io', 'gnuscreen.org', 'fishshell.com', 'nushell.sh', 'xonsh.org', 'elvish.io', 'charm.sh', 'textualize.io');

// Package registries
add('Technology', ['Programming'], 'npmjs.com', 'pypi.org', 'crates.io', 'rubygems.org', 'packagist.org', 'nuget.org', 'mvnrepository.com', 'hex.pm', 'pub.dev', 'pkg.go.dev', 'cpan.org', 'metacpan.org', 'hackage.haskell.org', 'lib.rs', 'jsr.io', 'deb.nodesource.com', 'yarnpkg.com', 'pnpm.io', 'bun.sh');

// Testing
add('Technology', ['Programming'], 'jestjs.io', 'vitest.dev', 'cypress.io', 'playwright.dev', 'testing-library.com', 'selenium.dev', 'webdriver.io', 'puppeteer.github.io', 'mochajs.org', 'chaijs.com', 'sinonjs.org', 'qunitjs.com', 'pytest.org', 'docs.pytest.org', 'testcontainers.com', 'storybook.js.org', 'chromatic.com', 'applitools.com', 'percy.io', 'browserstack.com', 'saucelabs.com', 'lambdatest.com');

// Tech blogs and news
add('Technology', ['Programming'], 'dev.to', 'hackernoon.com', 'infoq.com', 'thenewstack.io', 'dzone.com', 'smashingmagazine.com', 'sitepoint.com', 'scotch.io', 'logrocket.com', 'blog.logrocket.com', 'css-tricks.com', 'alistapart.com', 'codrops.com', 'tympanus.net', 'freecodecamp.org', 'web.dev', 'developers.google.com', 'dailydev.to', 'bytes.dev', 'tldr.tech', 'changelog.com', 'theregister.com', 'slashdot.org', 'lobste.rs');

// ============================================================================
// AI
// ============================================================================

add('AI', ['LLMs'], 'openai.com', 'anthropic.com', 'mistral.ai', 'cohere.com', 'ai.meta.com', 'deepmind.google', 'ai.google', 'together.ai', 'groq.com', 'fireworks.ai', 'anyscale.com', 'replicate.com', 'stability.ai', 'aleph-alpha.com', 'ai21.com', 'reka.ai', 'inflection.ai', 'deepseek.com', 'zhipuai.cn', 'character.ai');
add('AI', ['Chatbots'], 'chatgpt.com', 'chat.openai.com', 'claude.ai', 'gemini.google.com', 'poe.com', 'perplexity.ai', 'you.com', 't3.chat', 'phind.com', 'blackbox.ai', 'codeium.com', 'tabnine.com', 'cursor.com', 'continue.dev', 'aider.chat', 'copilot.github.com', 'sourcegraph.com', 'cody.dev', 'supermaven.com', 'bolt.new', 'v0.dev', 'lovable.dev', 'replit.com/agent');
add('AI', ['Machine Learning'], 'huggingface.co', 'kaggle.com', 'tensorflow.org', 'pytorch.org', 'scikit-learn.org', 'keras.io', 'wandb.ai', 'mlflow.org', 'lightning.ai', 'ray.io', 'dvc.org', 'neptune.ai', 'clearml.com', 'dagshub.com', 'labelbox.com', 'roboflow.com', 'spacy.io', 'fastai.com', 'jax.readthedocs.io', 'flax.readthedocs.io', 'mxnet.apache.org', 'onnx.ai', 'onnxruntime.ai', 'openvino.ai', 'openmmlab.com');
add('AI', ['Local Models'], 'ollama.ai', 'ollama.com', 'lmstudio.ai', 'jan.ai', 'gpt4all.io', 'llamafile.ai', 'text-generation-webui.com', 'koboldai.com', 'localai.io', 'mlc.ai', 'llamacpp.github.io', 'exo.explorer.ai', 'msty.app', 'lm-sys.org');
add('AI', ['Prompts'], 'promptbase.com', 'flowgpt.com', 'promptingguide.ai', 'learnprompting.org', 'promptperfect.jina.ai', 'smith.langchain.com', 'langchain.com', 'llamaindex.ai', 'langflow.org', 'flowise.ai', 'dify.ai', 'dust.tt', 'trulens.org', 'promptfoo.dev');
add('AI', ['Research'], 'arxiv.org', 'paperswithcode.com', 'semanticscholar.org', 'scholar.google.com', 'connectedpapers.com', 'elicit.com', 'consensus.app', 'inciteful.xyz', 'openreview.net', 'aclanthology.org', 'neurips.cc', 'icml.cc', 'iclr.cc', 'aaai.org', 'ijcai.org', 'cvpr.org', 'distill.pub', 'lilianweng.github.io');
add('AI', ['Ethics'], 'partnershiponai.org', 'ainowinstitute.org', 'futureoflife.org', 'alignmentforum.org', 'lesswrong.com');

// ============================================================================
// Design
// ============================================================================

add('Design', ['UI', 'Inspiration'], 'dribbble.com', 'behance.net', 'awwwards.com', 'csswinner.com', 'siteinspire.com', 'lapa.ninja', 'landingfolio.com', 'mobbin.com', 'screenlane.com', 'pageflows.com', 'uijar.com', 'collectui.com', 'onepagelove.com', 'godly.website', 'saaslandingpage.com', 'bestwebsite.gallery', 'webdesigninspiration.com', 'httpster.net', 'minimal.gallery', 'dark.design', 'brutalistwebsites.com', 'hoverstat.es', 'designspiration.com');
add('Design', ['UI'], 'figma.com', 'sketch.com', 'framer.com', 'penpot.app', 'lunacy.icons8.com', 'invisionapp.com', 'zeplin.io', 'abstract.com', 'whimsical.com', 'excalidraw.com', 'tldraw.com', 'miro.com', 'figjam.com', 'origami.design', 'principle.app', 'protopie.io', 'maze.co', 'useberry.com', 'hotjar.com', 'fullstory.com', 'logrocket.com');
add('Design', ['Graphics'], 'canva.com', 'adobe.com', 'pixlr.com', 'photopea.com', 'remove.bg', 'gimp.org', 'inkscape.org', 'vectornator.io', 'lunacy.icons8.com', 'icons8.com', 'flaticon.com', 'iconify.design', 'heroicons.com', 'lucide.dev', 'phosphoricons.com', 'tabler.io', 'feathericons.com', 'remixicon.com', 'svgrepo.com', 'undraw.co', 'illustrations.co', 'storyset.com', 'humaaans.com', 'blush.design', 'openpeeps.com', 'absurd.design', 'pixeltrue.com', 'manypixels.co', 'drawkit.io', 'isometric.online');
add('Design', ['Typography'], 'fonts.google.com', 'fontpair.co', 'typewolf.com', 'fontsquirrel.com', 'fontshare.com', 'fontjoy.com', 'fontsinuse.com', 'typographica.org', 'beautifulwebtype.com', 'brick.im', 'fonts.bunny.net', 'atipofoundry.com', 'klim.co.nz', 'colophon-foundry.org', 'futurefonts.xyz', 'v-fonts.com', 'wakamaifondue.com', 'wordmark.it', 'typekit.com', 'myfonts.com', 'creativemarket.com');
add('Design', ['Color'], 'coolors.co', 'colorhunt.co', 'paletton.com', 'color.adobe.com', 'colormind.io', 'colorbox.io', 'hue.tools', 'realtime-colors.com', 'colormagic.app', 'huetone.ardov.me', 'leonardocolor.io', 'contrast-ratio.com', 'whocanuse.com', 'accessible-colors.com', 'colorable.jxnblk.com', 'happyhues.co', 'palettes.shecodes.io', 'colordesigner.io', 'mycolor.space', 'flatuicolors.com', 'materialui.co', 'khroma.co');
add('Design', ['Accessibility'], 'a11yproject.com', 'wave.webaim.org', 'dequeuniversity.com', 'webaim.org', 'axe-core.com', 'pa11y.org', 'tenon.io', 'accessibilityinsights.io', 'color-contrast-checker.deque.com', 'accessibe.com', 'userway.org');
add('Design', ['CSS'], 'cssgradient.io', 'animista.net', 'neumorphism.io', 'glassmorphism.com', 'uiverse.io', 'cssgrid-generator.netlify.app', 'flexboxfroggy.com', 'cssgridgarden.com', 'flexbox.malven.co', 'grid.malven.co', 'bennettfeely.com', 'cubic-bezier.com', 'easing.net', 'shadows.brumm.af', 'keyframes.app', 'shapedivider.app', 'getwaves.io', 'blobmaker.app', 'haikei.app', 'clippy.green', 'cssbuttons.app', 'layoutit.com', 'gridbyexample.com', 'every-layout.dev', 'moderncss.dev', 'smolcss.dev');
add('Design', ['Portfolios'], 'carbonmade.com', 'crevado.com', 'journoportfolio.com', 'semplice.com', 'readymag.com', 'cargo.site', 'squarespace.com', 'wix.com', 'webflow.com', 'format.com', 'myportfolio.com', 'dunked.com');
add('Design', ['Layout'], 'tailwindui.com', 'material.io', 'ant.design', 'blueprint.palantir.com', 'evergreen.segment.com', 'geist-ui.dev', 'nextui.org', 'park-ui.com', 'ariakit.org', 'reach-ui.com', 'base-ui.com');

// ============================================================================
// Careers
// ============================================================================

add('Careers', ['Job Hunting'], 'linkedin.com', 'indeed.com', 'glassdoor.com', 'monster.com', 'ziprecruiter.com', 'dice.com', 'wellfound.com', 'levels.fyi', 'blind.com', 'teamblind.com', 'simplyhired.com', 'careerbuilder.com', 'snagajob.com', 'hired.com', 'otta.com', 'cord.co', 'arc.dev', 'turing.com', 'gun.io', 'x-team.com', 'andela.com', 'stackoverflow.com/jobs', 'github.com/jobs', 'angel.co/jobs', 'himalayas.app', 'powertofly.com', 'diversitytech.com', 'outerjoin.us', 'inclusively.com', 'built-in.com', 'builtinnyc.com', 'builtinla.com', 'builtinchicago.com', 'builtinaustin.com', 'builtinboston.com', 'builtincolorado.com', 'builtinseattle.com', 'builtinsf.com');
add('Careers', ['Interviewing'], 'interviewing.io', 'pramp.com', 'triplebyte.com', 'gainlo.co', 'exponent.com', 'igotanoffer.com', 'interviewcake.com', 'designgurus.org', 'techinterviewhandbook.org', 'yangshun.github.io');
add('Careers', ['Freelancing'], 'upwork.com', 'fiverr.com', 'toptal.com', 'freelancer.com', 'contra.com', '99designs.com', 'designcrowd.com', 'guru.com', 'peopleperhour.com', 'truelancer.com', 'codementor.io', 'gigster.com', 'aquent.com', 'catalant.com', 'malt.com', 'pangian.com', 'kolabtree.com');
add('Careers', ['Remote Work'], 'weworkremotely.com', 'remoteok.com', 'flexjobs.com', 'remote.co', 'nodesk.co', 'remoteleaf.com', 'remotehub.com', 'letsworkremotely.com', 'remoters.net', 'dynamitejobs.com', 'remotive.com', 'workingnomads.com', 'justremote.co', 'jobspresso.co', 'skip-the-drive.com', 'europeremotely.com', 'remotefront.com');
add('Careers', ['Resumes'], 'resume.io', 'novoresume.com', 'canva.com/resumes', 'zety.com', 'resumegenius.com', 'enhancv.com', 'flowcv.com', 'rxresu.me', 'standardresume.co', 'visualcv.com', 'creddle.io', 'jsonresume.org');
add('Careers', ['Networking'], 'lunchclub.com', 'shapr.co', 'bumble.com/bizz');

// ============================================================================
// Business
// ============================================================================

add('Business', ['Startups'], 'ycombinator.com', 'producthunt.com', 'indiehackers.com', 'crunchbase.com', 'techcrunch.com', 'angel.co', 'stripe.com', 'pitchbook.com', 'f6s.com', 'gust.com', 'betalist.com', 'startupschool.org', 'foundersfund.com', 'a16z.com', 'sequoiacap.com', 'firstround.com', 'techstars.com', 'masschallenge.org', 'venturebeat.com', 'saastr.com', 'microconf.com', 'barnacl.es', 'growthhackers.com');
add('Business', ['Marketing'], 'mailchimp.com', 'hubspot.com', 'semrush.com', 'ahrefs.com', 'moz.com', 'buffer.com', 'hootsuite.com', 'later.com', 'sproutsocial.com', 'socialbakers.com', 'buzzsumo.com', 'similarweb.com', 'hotjar.com', 'mixpanel.com', 'amplitude.com', 'segment.com', 'heap.io', 'kissmetrics.io', 'crazyegg.com', 'unbounce.com', 'leadpages.com', 'instapage.com', 'convertkit.com', 'activecampaign.com', 'drip.com', 'sendgrid.com', 'postmarkapp.com', 'mailgun.com', 'brevo.com', 'getresponse.com', 'aweber.com', 'constantcontact.com', 'campaignmonitor.com', 'moosend.com', 'plausible.io', 'fathom.io', 'umami.is', 'matomo.org', 'goatcounter.com');
add('Business', ['Management'], 'notion.so', 'asana.com', 'monday.com', 'basecamp.com', 'jira.atlassian.com', 'trello.com', 'linear.app', 'clickup.com', 'wrike.com', 'teamwork.com', 'smartsheet.com', 'microsoft.com/teams', 'slack.com', 'discord.com', 'zoom.us', 'whereby.com', 'around.co', 'gather.town', 'mural.co', 'figboard.com', 'conceptboard.com', 'loom.com', 'pitch.com', 'prezi.com', 'slidesgo.com', 'beautiful.ai');
add('Business', ['Strategy'], 'hbr.org', 'mckinsey.com', 'bcg.com', 'bain.com', 'strategyzer.com', 'leanstack.com', 'miro.com/templates', 'canvanizer.com');

// ============================================================================
// Finance
// ============================================================================

add('Finance', ['Investing'], 'robinhood.com', 'fidelity.com', 'vanguard.com', 'schwab.com', 'etrade.com', 'wealthfront.com', 'betterment.com', 'morningstar.com', 'seekingalpha.com', 'fool.com', 'investopedia.com', 'finance.yahoo.com', 'bloomberg.com', 'cnbc.com', 'marketwatch.com', 'wallstreetjournal.com', 'barrons.com', 'tradingview.com', 'finviz.com', 'stockanalysis.com', 'simplywall.st', 'gurufocus.com', 'macrotrends.net', 'ycharts.com', 'koyfin.com', 'portfoliovisualizer.com', 'bogleheads.org', 'earlyretirementnow.com', 'mrmoneymustache.com', 'jlcollinsnh.com', 'madfientist.com');
add('Finance', ['Banking'], 'chase.com', 'bankofamerica.com', 'wellsfargo.com', 'ally.com', 'capitalone.com', 'sofi.com', 'marcus.com', 'discover.com', 'usaa.com', 'navyfederal.org', 'penfed.org', 'alliant.com', 'synchronybank.com', 'citibank.com', 'hsbc.com', 'barclays.com', 'chime.com', 'current.com', 'one.app', 'wealthsimple.com');
add('Finance', ['Budgeting'], 'mint.com', 'ynab.com', 'personalcapital.com', 'nerdwallet.com', 'creditkarma.com', 'bankrate.com', 'wallethub.com', 'thepennyhoarder.com', 'wisebread.com', 'daveramsey.com', 'everydollar.com', 'goodbudget.com', 'copilot.money', 'monarchmoney.com', 'lunchmoney.app', 'tillerhq.com');
add('Finance', ['Crypto'], 'coinbase.com', 'binance.com', 'kraken.com', 'coingecko.com', 'coinmarketcap.com', 'etherscan.io', 'blockchain.com', 'gemini.com', 'crypto.com', 'bitfinex.com', 'bitstamp.net', 'kucoin.com', 'bybit.com', 'dextools.io', 'uniswap.org', 'aave.com', 'compound.finance', 'opensea.io', 'rarible.com', 'zapper.xyz', 'debank.com', 'defillama.com', 'messari.io', 'glassnode.com', 'dune.com', 'nansen.ai', 'chainalysis.com');
add('Finance', ['Taxes'], 'turbotax.intuit.com', 'hrblock.com', 'irs.gov', 'freetaxusa.com', 'taxact.com', 'creditkarma.com/tax', 'jacksonhewitt.com', 'libertytax.com');
add('Finance', ['Real Estate'], 'zillow.com', 'redfin.com', 'realtor.com', 'trulia.com', 'apartments.com', 'rent.com', 'hotpads.com', 'padmapper.com', 'zumper.com', 'streeteasy.com', 'compass.com', 'opendoor.com', 'offerpad.com', 'fundrise.com', 'roofstock.com', 'arrived.com', 'biggerpockets.com', 'loopnet.com', 'crexi.com', 'reonomy.com');
add('Finance', ['Insurance'], 'geico.com', 'progressive.com', 'statefarm.com', 'allstate.com', 'usaa.com/insurance', 'lemonade.com', 'root.com', 'policygenius.com', 'haven.com', 'ethos.com');
add('Finance', ['FIRE'], 'mrmoneymustache.com', 'earlyretirementnow.com', 'madfientist.com', 'financialsamurai.com', 'choosefi.com', 'gocurrycracker.com', 'frugalwoods.com', 'jlcollinsnh.com', 'rootofgood.com', 'retireby40.org', 'fourpillarfreedom.com', 'physicianonfire.com');

// ============================================================================
// Science
// ============================================================================

add('Science', ['Research'], 'nature.com', 'sciencedirect.com', 'pnas.org', 'plos.org', 'jstor.org', 'researchgate.net', 'pubmed.ncbi.nlm.nih.gov', 'science.org', 'cell.com', 'thelancet.com', 'bmj.com', 'nejm.org', 'wiley.com', 'springer.com', 'frontiersin.org', 'mdpi.com', 'hindawi.com', 'biomedcentral.com', 'biorxiv.org', 'medrxiv.org', 'chemrxiv.org', 'ssrn.com', 'preprints.org', 'zenodo.org', 'figshare.com', 'osf.io', 'protocols.io', 'sci-hub.se');
add('Science', ['Space', 'Astronomy'], 'nasa.gov', 'spacex.com', 'space.com', 'universetoday.com', 'esa.int', 'jwst.nasa.gov', 'spacenews.com', 'nasaspaceflight.com', 'planetary.org', 'skyandtelescope.org', 'astronomy.com', 'astrobites.org', 'apod.nasa.gov', 'hubblesite.org', 'stsci.edu', 'eso.org', 'iau.org', 'spaceflight.nasa.gov', 'rocketlaunch.live', 'nextspaceflight.com', 'blueorigin.com', 'rocketlabusa.com', 'astra.com', 'relativityspace.com', 'stellarium.org', 'stellarium-web.org', 'worldwidetelescope.org', 'heavens-above.com');
add('Science', ['Environment'], 'epa.gov', 'noaa.gov', 'climatecentral.org', 'earthobservatory.nasa.gov', 'carbonbrief.org', 'skepticalscience.com', 'realclimate.org', 'drawdown.org', 'ipcc.ch', 'unfccc.int', 'iea.org', 'irena.org', 'worldwildlife.org', 'nature.org', 'sierraclub.org', 'nrdc.org', 'edf.org', 'greenpeace.org', 'oceanconservancy.org');
add('Science', ['Math'], 'wolframalpha.com', 'mathworld.wolfram.com', 'desmos.com', 'brilliant.org', 'khanacademy.org', 'mathsisfun.com', 'paulbourke.net', 'cut-the-knot.org', 'projecteuler.net', 'oeis.org', 'geogebra.org', 'symbolab.com', 'integral-calculator.com', 'derivative-calculator.net', 'mathjax.org', 'katex.org', 'overleaf.com', 'ctan.org', 'texstudio.org', 'detexify.kirelabs.org');
add('Science', ['Physics'], 'physics.org', 'physicsworld.com', 'quantamagazine.org', 'phys.org', 'aps.org', 'iop.org', 'cern.ch', 'fermilab.gov', 'slac.stanford.edu');
add('Science', ['Biology'], 'ncbi.nlm.nih.gov', 'uniprot.org', 'genome.ucsc.edu', 'ensembl.org', 'geneontology.org', 'addgene.org', 'snapgene.com', 'benchling.com');
add('Science', ['Chemistry'], 'acs.org', 'rsc.org', 'iupac.org', 'chemspider.com', 'pubchem.ncbi.nlm.nih.gov', 'molview.org', 'avogadro.cc');

// ============================================================================
// Health
// ============================================================================

add('Health', ['Medicine'], 'webmd.com', 'mayoclinic.org', 'healthline.com', 'nih.gov', 'cdc.gov', 'who.int', 'medlineplus.gov', 'clevelandclinic.org', 'hopkinsmedicine.org', 'mountsinai.org', 'drugs.com', 'rxlist.com', 'goodrx.com', 'uptodate.com', 'medscape.com', 'ncbi.nlm.nih.gov', 'patient.info', 'nhs.uk', 'ada.com', 'zocdoc.com', 'hims.com', 'ro.co', 'sesamecare.com', 'khealth.com');
add('Health', ['Fitness'], 'strava.com', 'myfitnesspal.com', 'fitbit.com', 'garmin.com', 'whoop.com', 'bodybuilding.com', 'stronglifts.com', 'muscleandstrength.com', 't-nation.com', 'barbend.com', 'natalifitness.com', 'darebee.com', 'exrx.net', 'strengthlevel.com', 'symmetricstrength.com', 'fitnessblender.com', 'hasfit.com', 'athleanx.com', 'nasm.org', 'acsm.org', 'crossfit.com', 'peloton.com', 'tonal.com', 'future.co', 'caliber.com', 'hevy.com', 'strong.app', 'jefit.com', 'fitbod.me', 'trainingpeaks.com', 'intervals.icu');
add('Health', ['Nutrition'], 'cronometer.com', 'calorieking.com', 'nutritiondata.self.com', 'eatthismuch.com', 'fatsecret.com', 'loseit.com', 'noom.com', 'carbmanager.com', 'wholefoods.com', 'thrive.com', 'vitacost.com');
add('Health', ['Supplements'], 'examine.com', 'labdoor.com', 'consumerlab.com', 'iherb.com', 'swansonvitamins.com', 'nootropicsdepot.com', 'bulksupplements.com');
add('Health', ['Wellness'], 'headspace.com', 'calm.com', 'insighttimer.com', 'balance.app', 'meditopia.com', 'simplehabit.com');
add('Health', ['Mindfulness'], 'mindful.org', 'wakingup.com', 'tenpercent.com', 'plumvillage.org', 'dharmaseed.org', 'audiodharma.org', 'tarabrach.com');
add('Health', ['Biohacking'], 'foundmyfitness.com', 'hubermanlab.com', 'bulletproof.com', 'bengreenfieldfitness.com', 'kevinrose.com', 'selfhacked.com', 'quantifiedself.com', 'levelshealth.com', 'oura.com', 'eightsleep.com');
add('Health', ['Mental Health'], 'betterhelp.com', 'talkspace.com', 'psychologytoday.com', 'nami.org', 'mhanational.org', 'samhsa.gov', 'adaa.org', 'apa.org', 'psychiatry.org', 'crisistextline.org', '988lifeline.org', 'nothingmuch.com');
add('Health', ['Vision'], 'aao.org', 'allaboutvision.com', 'warbyparker.com', 'zenni.com', 'eyebuydirect.com', 'framesdirect.com');

// ============================================================================
// Sports
// ============================================================================

add('Sports', ['Baseball'], 'mlb.com', 'baseballreference.com', 'fangraphs.com', 'baseballsavant.mlb.com', 'baseball-reference.com', 'brooksbaseball.net', 'pitcherlist.com', 'baseballprospectus.com', 'rotowire.com/baseball');
add('Sports', ['Football'], 'nfl.com', 'espn.com', 'profootballreference.com', 'pro-football-reference.com', 'nflfastR.com', 'theathletic.com', 'footballoutsiders.com', 'pff.com', 'cbssports.com', 'foxsports.com', 'nbcsports.com', 'bleacherreport.com', 'si.com', 'sbnation.com', 'deadspin.com', 'theringer.com');
add('Sports', ['Fantasy'], 'fantasypros.com', 'sleeperbot.com', 'sleeper.com', 'underdogfantasy.com', 'draftkings.com', 'fanduel.com', 'prizepicks.com', 'rotoballer.com', 'footballguys.com', 'rotogrinders.com');
add('Sports', ['Running'], 'runnersworld.com', 'runkeeper.com', 'mapmyrun.com', 'strava.com/running', 'fellrnr.com', 'outsideonline.com/running', 'letsrun.com', 'irunfar.com', 'ultrasignup.com', 'marathonguide.com', 'runblogrun.com', 'trailrunnermag.com', 'coros.com', 'suunto.com');
add('Sports', ['Rowing'], 'concept2.com', 'britishrowing.org', 'worldrowing.com', 'rowingrelated.com');
add('Sports', ['Swimming'], 'usms.org', 'swimmingworldmagazine.com', 'usaswimming.org', 'fina.org', 'swimswam.com', 'goswim.tv');

// ============================================================================
// Cycling
// ============================================================================

add('Cycling', ['Bikes'], 'bikeradar.com', 'cyclingtips.com', 'road.cc', 'cyclingweekly.com', 'pinkbike.com', 'velonews.com', 'cyclingnews.com', 'bicycling.com', 'bikerumor.com', 'bikemag.com', 'singletrackworld.com', 'nsmb.com', 'vitalMTB.com', 'mtbr.com', 'pezcyclingnews.com', 'cyclist.co.uk', 'granfondo-cycling.com', 'ciclismointernacional.com');
add('Cycling', ['Gear'], 'competitivecyclist.com', 'jensonusa.com', 'chainreactioncycles.com', 'wiggle.com', 'trekbikes.com', 'specialized.com', 'cannondale.com', 'giant-bicycles.com', 'santacruzbicycles.com', 'canyon.com', 'orbea.com', 'cervelo.com', 'scott-sports.com', 'bmc-switzerland.com', 'yeticycles.com', 'ridefox.com', 'sframbikes.com', 'ribblecycles.co.uk', 'merlincycles.com', 'probikekit.com', 'mantel.com', 'bike-components.de', 'bike24.com', 'sigmasports.com');
add('Cycling', ['Components'], 'shimano.com', 'sram.com', 'campagnolo.com', 'dtswiss.com', 'mavic.com', 'zipp.com', 'enve.com', 'chriskingbuzz.com', 'wolftoothcomponents.com', 'oneupcomponents.com', 'industry9.com', 'hopetech.com');
add('Cycling', ['Routes'], 'ridewithgps.com', 'komoot.com', 'bikepacking.com', 'gravelmap.com', 'trailforks.com', 'singletracks.com', 'mtbproject.com', 'bikepackingroots.org', 'cycletouring.org');
add('Cycling', ['Maintenance'], 'parktool.com', 'sheldonbrown.com', 'bikeforums.net', 'lfgss.com');
add('Cycling', ['Gravel'], 'gravelcyclist.com', 'ridinggravel.com', 'gravel.cc', 'thereisnooffseason.com');
add('Cycling', ['Bikepacking'], 'bikepacking.com', 'bikepackingroots.org', 'crazyguyonabike.com', 'travellingtwo.com', 'apidura.com', 'ortlieb.com', 'revelatedesigns.com');

// ============================================================================
// Music
// ============================================================================

add('Music', ['Listening'], 'spotify.com', 'open.spotify.com', 'music.apple.com', 'tidal.com', 'bandcamp.com', 'soundcloud.com', 'last.fm', 'deezer.com', 'music.youtube.com', 'pandora.com', 'iheart.com', 'audiomack.com', 'mixcloud.com', 'freemusicarchive.org', 'nts.live', 'radiooooo.com', 'musicbrainz.org', 'discogs.com', 'rateyourmusic.com', 'albumoftheyear.org', 'songkick.com', 'setlist.fm', 'songwhip.com');
add('Music', ['Gear'], 'reverb.com', 'sweetwater.com', 'musiciansfriend.com', 'thomann.de', 'zzounds.com', 'amazon.com/music', 'samash.com', 'guitarcenter.com', 'americanmusical.com', 'adorama.com/music', 'bhphotovideo.com/music', 'monoprice.com');
add('Music', ['Production'], 'splice.com', 'landr.com', 'ableton.com', 'native-instruments.com', 'izotope.com', 'fl-studio.com', 'reaper.fm', 'bandlab.com', 'focusrite.com', 'presonus.com', 'steinberg.net', 'propellerheads.com', 'arturia.com', 'waves.com', 'soundtoys.com', 'fabfilter.com', 'plugin-alliance.com', 'uaudio.com', 'audacityteam.org', 'ardour.org', 'lmms.io', 'cockos.com', 'bedroomproducersblog.com', 'attackmagazine.com', 'soundonsound.com', 'gearslutz.com');
add('Music', ['Guitar'], 'ultimate-guitar.com', 'justinguitar.com', 'guitarworld.com', 'premierguitar.com', 'fender.com', 'gibson.com', 'prs.com', 'ibanez.com', 'taylorengines.com', 'martin.com', 'epiphone.com', 'squier.com', 'orangeamps.com', 'boss.info', 'strymon.net', 'walrusaudio.com', 'earthquakerdevices.com', 'jhs-pedals.com', 'tcelectronic.com', 'line6.com', 'fractalaudio.com', 'neuraldsp.com', 'positivegrid.com', 'songsterr.com', 'chordify.net');
add('Music', ['Bass'], 'talkbass.com', 'basschat.co.uk', 'scottsbasslessons.com', 'studybass.com');
add('Music', ['Drums'], 'drummerworld.com', 'vicfirth.com', 'drumeo.com', 'moderndrummer.com');
add('Music', ['Theory'], 'musictheory.net', 'teoria.com', 'hooktheory.com', 'artofcomposing.com', 'musicnotes.com', 'imslp.org', 'musescore.com', 'musescore.org', 'flat.io', 'noteflight.com', 'soundslice.com', 'tonejs.github.io');

// ============================================================================
// Food
// ============================================================================

add('Food', ['Recipes'], 'allrecipes.com', 'food.com', 'epicurious.com', 'bonappetit.com', 'seriouseats.com', 'simplyrecipes.com', 'budgetbytes.com', 'cookieandkate.com', 'minimalistbaker.com', 'kingarthurbaking.com', 'sallysbakingaddiction.com', 'smittenkitchen.com', 'pinchofyum.com', 'halfbakedharvest.com', 'damndelicious.net', 'skinnytaste.com', 'thekitchn.com', 'justonecookbook.com', 'recipetineats.com', 'loveandlemons.com', 'ohsheglows.com', 'thugkitchen.com', 'foodwishes.com', 'chefsteps.com', 'yummly.com', 'supercook.com', 'myfridgefood.com', 'tasteatlas.com');
add('Food', ['Restaurants'], 'yelp.com', 'opentable.com', 'grubhub.com', 'doordash.com', 'ubereats.com', 'seamless.com', 'postmates.com', 'caviar.com', 'instacart.com', 'resy.com', 'tock.com', 'eater.com', 'infatuation.com', 'zagat.com', 'thrillist.com', 'timeout.com/food');
add('Food', ['Cooking'], 'foodnetwork.com', 'tasty.co', 'americastestkitchen.com', 'cooksillustrated.com', 'cooking.nytimes.com', 'saveur.com', 'food52.com', 'chowhound.com', 'delish.com', 'bettycrocker.com', 'pillsbury.com', 'marthastewart.com');
add('Food', ['Drinks'], 'vinepair.com', 'wine-searcher.com', 'untappd.com', 'diffordsguide.com', 'liquor.com', 'punchdrink.com', 'imbibemagazine.com', 'totalwine.com', 'vivino.com', 'cellartracker.com', 'beeradvocate.com', 'ratebeer.com', 'homebrewtalk.com', 'homebrewersassociation.org');
add('Food', ['Baking'], 'kingarthurbaking.com', 'sallysbakingaddiction.com', 'preppy-kitchen.com', 'handletheheat.com', 'bakefromscratch.com', 'theperfectloaf.com', 'breadtopia.com');
add('Food', ['Meal Prep'], 'mealime.com', 'eatthismuch.com', 'platejoy.com', 'cooksmarts.com', 'workweeklunch.com');

// ============================================================================
// Travel
// ============================================================================

add('Travel', ['Planning'], 'tripadvisor.com', 'booking.com', 'airbnb.com', 'kayak.com', 'skyscanner.com', 'google.com/travel', 'rome2rio.com', 'hostelworld.com', 'hotels.com', 'expedia.com', 'travelocity.com', 'orbitz.com', 'priceline.com', 'hotwire.com', 'agoda.com', 'momondo.com', 'hipmunk.com', 'secretflying.com', 'theflightdeal.com', 'scottscheapflights.com', 'going.com', 'hopper.com', 'google.com/flights', 'skiplagged.com', 'matrix.itasoftware.com', 'seatguru.com', 'flightaware.com', 'flightradar24.com', 'wanderlog.com', 'roadtrippers.com', 'furkot.com');
add('Travel', ['Destinations'], 'lonelyplanet.com', 'atlasobscura.com', 'nomadicmatt.com', 'culturetrip.com', 'roughguides.com', 'fodors.com', 'frommers.com', 'ricksteves.com', 'matadornetwork.com', 'nationalgeographic.com/travel', 'cntraveler.com', 'travelandleisure.com', 'afar.com', 'thepointsguy.com', 'onemileatatime.com', 'viewfromthewing.com', 'nerdywithchildren.com');
add('Travel', ['Guides'], 'wikivoyage.org', 'wikitravel.org', 'travelfish.org', 'seat61.com', 'rome2rio.com', 'tripsavvy.com');
add('Travel', ['One Bag'], 'onebag.com', 'packhacker.com', 'carryology.com', 'reddit.com/r/onebag', 'chasereeves.net', 'tortugabackpacks.com', 'nomadicmatt.com/packing', 'snarky-nomad.com');
add('Travel', ['Culture'], 'timeout.com', 'getlocalguide.com', 'airbnb.com/experiences', 'withlocals.com', 'guruwalk.com', 'civitatis.com', 'getyourguide.com', 'viator.com', 'klook.com');

// ============================================================================
// Gaming
// ============================================================================

add('Gaming', ['PC'], 'store.steampowered.com', 'steampowered.com', 'gog.com', 'epicgames.com', 'pcgamer.com', 'rockpapershotgun.com', 'pcgamingwiki.com', 'hltb.com', 'howlongtobeat.com', 'itch.io', 'g2a.com', 'cdkeys.com', 'greenmangaming.com', 'humblebundle.com', 'fanatical.com', 'isthereanydeal.com', 'gg.deals', 'dekudeals.com', 'psndeals.com', 'cheapshark.com', 'steamdb.info', 'steamcharts.com', 'protondb.com', 'lutris.net', 'heroicgameslauncher.com', 'pcpartpicker.com', 'userbenchmark.com', 'gpucheck.com', 'techpowerup.com');
add('Gaming', ['Console'], 'playstation.com', 'xbox.com', 'nintendo.com', 'ign.com', 'gamespot.com', 'kotaku.com', 'polygon.com', 'gamesradar.com', 'destructoid.com', 'eurogamer.net', 'rpgamer.com', 'pushsquare.com', 'nintendolife.com', 'purexbox.com', 'opencritic.com', 'metacritic.com', 'gamefaqs.gamespot.com');
add('Gaming', ['Board Games'], 'boardgamegeek.com', 'boardgamearena.com', 'tabletopia.com', 'tabletopsimulator.com', 'yucata.de', 'dized.com', 'renegadegamestudios.com', 'stonemaier games.com');
add('Gaming', ['Retro'], 'retroachievements.org', 'romhacking.net', 'vimm.net', 'emudeck.com', 'retropie.org.uk', 'lakka.tv', 'libretro.com', 'retroarch.com', 'emulationstation.org', 'mamedev.org', 'dolphin-emu.org', 'rpcs3.net', 'cemu.info', 'ryujinx.org', 'yuzu-emu.org');
add('Gaming', ['Puzzles'], 'nytimes.com/crosswords', 'nytimes.com/games', 'worldle.teuteuf.fr', 'connections.nytimes.com', 'puzzle-baron.com', 'jigsawplanet.com', 'chess.com', 'lichess.org', 'puzzling.stackexchange.com');

// ============================================================================
// News
// ============================================================================

add('News', ['World'], 'nytimes.com', 'washingtonpost.com', 'bbc.com', 'bbc.co.uk', 'reuters.com', 'apnews.com', 'theguardian.com', 'aljazeera.com', 'npr.org', 'pbs.org', 'usatoday.com', 'latimes.com', 'chicagotribune.com', 'bostonglobe.com', 'sfchronicle.com', 'dallasnews.com', 'miamiherald.com', 'seattletimes.com', 'denverpost.com', 'startribune.com', 'inquirer.com', 'tampabay.com', 'newsweek.com', 'time.com', 'usnews.com', 'economist.com', 'ft.com', 'foreignaffairs.com', 'foreignpolicy.com', 'dw.com', 'france24.com', 'abc.net.au', 'cbc.ca', 'scmp.com', 'japantimes.co.jp', 'straitstimes.com');
add('News', ['Politics'], 'politico.com', 'thehill.com', 'c-span.org', 'fivethirtyeight.com', 'ballotpedia.org', 'rollcall.com', 'realclearpolitics.com', 'talkingpointsmemo.com', 'reason.com', 'motherjones.com', 'thenation.com', 'nationalreview.com', 'theweek.com', 'axios.com', 'semafor.com');
add('News', ['Opinion'], 'theatlantic.com', 'newyorker.com', 'vox.com', 'slate.com', 'salon.com', 'jacobin.com', 'currentaffairs.org', 'aeon.co', 'nautil.us', 'longreads.com', 'lrb.co.uk', 'nybooks.com', 'prospect.org', 'lithub.com', 'theconversation.com');
add('News', ['Journalism'], 'propublica.org', 'bellingcat.com', 'theintercept.com', 'revealnews.org', 'icij.org', 'gijn.org', 'niemanlab.org', 'poynter.org', 'cjr.org', 'pressgazette.co.uk', 'reutersinstitute.politics.ox.ac.uk');
add('News', ['Local'], 'patch.com', 'nextdoor.com', 'citizen.com');

// ============================================================================
// Media
// ============================================================================

add('Media', ['Video'], 'youtube.com', 'vimeo.com', 'dailymotion.com', 'nebula.tv', 'curiositystream.com', 'rumble.com', 'odysee.com', 'bitchute.com', 'peertube.tv', 'twitch.tv', 'kick.com', 'floatplane.com', 'patreon.com', 'ko-fi.com', 'buymeacoffee.com', 'substack.com', 'gumroad.com');
add('Media', ['Podcasts'], 'podcasts.apple.com', 'pocketcasts.com', 'overcast.fm', 'castbox.fm', 'podbean.com', 'anchor.fm', 'transistor.fm', 'buzzsprout.com', 'captivate.fm', 'simplecast.com', 'spreaker.com', 'megaphone.fm', 'rssblue.com', 'podcastindex.org', 'listennotes.com', 'podchaser.com', 'chartable.com', 'spotify.com/podcasters', 'riverside.fm', 'descript.com', 'resonate.is', 'zencastr.com');
add('Media', ['Books'], 'goodreads.com', 'librarything.com', 'openlibrary.org', 'gutenberg.org', 'standardebooks.org', 'bookshop.org', 'thestorygraph.com', 'abebooks.com', 'alibris.com', 'betterworldbooks.com', 'libby.com', 'overdrive.com', 'audible.com', 'libro.fm', 'chirpbooks.com', 'hoopla.com', 'scribd.com', 'blinkist.com', 'getabstract.com', 'readwise.io', 'literal.club', 'hardcover.app', 'shepherd.com', 'fivebooks.com', 'whichbook.net');
add('Media', ['Film'], 'imdb.com', 'rottentomatoes.com', 'letterboxd.com', 'themoviedb.org', 'justwatch.com', 'boxofficemojo.com', 'mubi.com', 'criterionchannel.com', 'kanopy.com', 'tubi.tv', 'pluto.tv', 'tubitv.com', 'vudu.com', 'reelgood.com', 'flickchart.com', 'cinelist.co.uk', 'a24films.com', 'neonrated.com');
add('Media', ['Streaming'], 'netflix.com', 'hulu.com', 'disneyplus.com', 'hbomax.com', 'max.com', 'peacocktv.com', 'paramountplus.com', 'crunchyroll.com', 'funimation.com', 'hidive.com', 'vrv.co', 'appletv.apple.com', 'amazon.com/primevideo', 'discoveryplus.com', 'britbox.com', 'acorn.tv', 'shudder.com', 'sundancenow.com');
add('Media', ['TV'], 'tvtime.com', 'trakt.tv', 'tvmaze.com', 'thetvdb.com', 'episodate.com', 'simkl.com', 'showrss.info', 'serienjunkies.de');
add('Media', ['Music Apps'], 'spotify.com', 'music.apple.com', 'tidal.com', 'deezer.com', 'pandora.com');

// ============================================================================
// Education
// ============================================================================

add('Education', ['Courses'], 'coursera.org', 'udemy.com', 'edx.org', 'udacity.com', 'pluralsight.com', 'skillshare.com', 'lynda.com', 'masterclass.com', 'codecademy.com', 'freecodecamp.org', 'theodinproject.com', 'egghead.io', 'frontendmasters.com', 'laracasts.com', 'scrimba.com', 'khanacademy.org', 'mit.edu/opencourseware', 'ocw.mit.edu', 'openlearning.com', 'futurelearn.com', 'iversity.org', 'alison.com', 'open.edu', 'class-central.com', 'teachable.com', 'thinkific.com', 'podia.com', 'kajabi.com', 'gumroad.com', 'newline.co', 'fireship.io', 'zerotomastery.io', 'boot.dev', 'educative.io', 'datacamp.com', 'datascienceacademy.com', 'deeplearning.ai', 'fast.ai');
add('Education', ['Tutorials'], 'w3schools.com', 'tutorialspoint.com', 'geeksforgeeks.org', 'baeldung.com', 'digitalocean.com/community', 'programiz.com', 'javatpoint.com', 'realpython.com', 'learnxinyminutes.com', 'gobyexample.com', 'rustbyexample.com', 'learnopengl.com', 'raytracing.github.io', 'thebookofshaders.com', 'eloquentjavascript.net', 'javascript.info', 'learn.co', 'launchschool.com', 'betterexplained.com', 'visualgo.net');
add('Education', ['Reference'], 'wikipedia.org', 'en.wikipedia.org', 'britannica.com', 'merriam-webster.com', 'dictionary.com', 'thesaurus.com', 'etymonline.com', 'wiktionary.org', 'stanford.edu', 'mit.edu', 'harvard.edu', 'yale.edu', 'ox.ac.uk', 'cam.ac.uk');
add('Education', ['Languages'], 'duolingo.com', 'babbel.com', 'busuu.com', 'lingvist.com', 'anki.net', 'ankiweb.net', 'memrise.com', 'lingq.com', 'tandem.net', 'italki.com', 'hellotalk.com', 'pimsleur.com', 'rosettastone.com', 'clozemaster.com', 'bunpro.jp', 'wanikani.com', 'jisho.org', 'tatoeba.org', 'forvo.com', 'youglish.com', 'reverso.net', 'wordreference.com', 'deepl.com', 'linguee.com');
add('Education', ['Challenges'], 'frontendmentor.io', 'cssbattle.dev', 'icodethis.com', 'dailyui.co', 'greatfrontend.com', 'devchallenges.io', 'codewell.cc', 'florinpop.com', 'app-ideas.js.org', 'projectlearn.io');
add('Education', ['Academic'], 'coursera.org', 'edx.org', 'mitopencourseware.com', 'oyc.yale.edu', 'academicearth.org', 'classcentral.com');

// ============================================================================
// Shopping
// ============================================================================

add('Shopping', ['Electronics'], 'amazon.com', 'newegg.com', 'bestbuy.com', 'bhphotovideo.com', 'microcenter.com', 'adorama.com', 'monoprice.com', 'ebay.com', 'swappa.com', 'backmarket.com', 'woot.com', 'massdrop.com', 'drop.com', 'aliexpress.com', 'banggood.com', 'gearbest.com');
add('Shopping', ['Clothing'], 'nordstrom.com', 'uniqlo.com', 'hm.com', 'zara.com', 'asos.com', 'gap.com', 'jcrew.com', 'everlane.com', 'patagonia.com', 'lululemon.com', 'nike.com', 'adidas.com', 'newbalance.com', 'asics.com', 'brooksrunning.com', 'hoka.com', 'allbirds.com', 'bombas.com', 'bonobos.com', 'untuckit.com', 'madewell.com', 'anthropologie.com', 'freepeople.com', 'urbanoutfitters.com', 'forever21.com', 'oldnavy.com', 'macys.com', 'kohls.com', 'tjmaxx.com', 'marshalls.com', 'ross.com', 'poshmark.com', 'thredup.com', 'depop.com', 'grailed.com', 'therealreal.com', 'stockx.com', 'goat.com');
add('Shopping', ['Deals'], 'slickdeals.net', 'camelcamelcamel.com', 'honey.com', 'retailmenot.com', 'dealnews.com', 'techbargains.com', 'bensbargains.com', 'bradsdeals.com', 'offers.com', 'coupons.com', 'groupon.com', 'ibotta.com', 'rakuten.com', 'topcashback.com', 'retailmenot.com', 'wikibuy.com');
add('Shopping', ['Home Goods'], 'wayfair.com', 'ikea.com', 'crateandbarrel.com', 'westelm.com', 'potterybarn.com', 'target.com', 'walmart.com', 'costco.com', 'homedepot.com', 'lowes.com', 'overstock.com', 'pier1.com', 'worldmarket.com', 'cb2.com', 'article.com', 'joybird.com', 'burrow.com', 'floyd.com', 'allmodern.com', 'schoolhouseelectric.com');
add('Shopping', ['Outdoor Gear'], 'rei.com', 'backcountry.com', 'moosejaw.com', 'campsaver.com', 'enwild.com', 'steepandcheap.com', 'sierra.com', 'mountainsteals.com', 'gearx.com', 'outdoorgearlab.com', 'switchbacktravel.com', 'cleverHiker.com');
add('Shopping', ['Reviews'], 'wirecutter.com', 'rtings.com', 'pcmag.com', 'tomsguide.com', 'cnet.com', 'consumerreports.org', 'reviewed.com', 'techradar.com', 'digitaltrends.com', 'makeuseof.com', 'howtogeek.com', 'verge.com', 'engadget.com', 'gizmodo.com', 'wired.com', 'thestrategist.co.uk', 'nymag.com/strategist', 'buyersguide.org');

// ============================================================================
// Privacy
// ============================================================================

add('Privacy', ['VPN'], 'mullvad.net', 'protonvpn.com', 'nordvpn.com', 'expressvpn.com', 'surfshark.com', 'privateinternetaccess.com', 'windscribe.com', 'ivpn.net', 'airvpn.org', 'cryptostorm.is', 'azire.com', 'ovpn.com', 'hide.me', 'mozilla.org/vpn');
add('Privacy', ['Email'], 'proton.me', 'protonmail.com', 'tutanota.com', 'fastmail.com', 'simplelogin.io', 'anonaddy.com', 'addy.io', 'mailfence.com', 'posteo.de', 'mailbox.org', 'disroot.org', 'cock.li', 'guerrillamail.com', 'tempmail.com');
add('Privacy', ['Browsers'], 'brave.com', 'torproject.org', 'mozilla.org', 'vivaldi.com', 'librewolf.net', 'ungoogled-chromium.github.io', 'nicothin.github.io', 'nickel-browser.github.io', 'bromite.org', 'vanadium.app', 'mull.nickel.plus');
add('Privacy', ['Tools'], 'privacytools.io', 'privacyguides.org', 'eff.org', 'tosdr.org', 'prism-break.org', 'switching.software', 'degoogle.jlelse.eu', 'alternativeto.net', 'techlore.tech', 'thenewoil.org', 'watchyourhack.com', 'spreadprivacy.com', 'restoreprivacy.com');
add('Privacy', ['Ad Blocking'], 'ublockorigin.com', 'adguard.com', 'nextdns.io', 'controld.com', 'blokada.org', 'rethinkdns.com', 'dnsforge.de', 'dns.sb', 'cleanbrowsing.org');
add('Privacy', ['Data'], 'haveibeenpwned.com', 'dehashed.com', 'intelx.io', 'databreach.net');
add('Privacy', ['Encryption'], 'signal.org', 'element.io', 'matrix.org', 'briar.app', 'session.org', 'simplex.chat', 'wire.com', 'keybase.io', 'veracrypt.fr', 'cryptomator.org', 'boxcryptor.com', 'gpg4win.org', 'gnupg.org', 'age-encryption.org', 'minisign.org');

// ============================================================================
// Security
// ============================================================================

add('Security', ['Passwords'], 'bitwarden.com', '1password.com', 'lastpass.com', 'keepass.info', 'keepassxc.org', 'dashlane.com', 'nordpass.com', 'proton.me/pass', 'enpass.io', 'buttercup.pw', 'padloc.app', 'lesspass.com', 'spectre.app');
add('Security', ['Hardening'], 'cisa.gov', 'owasp.org', 'sans.org', 'nist.gov', 'securityheaders.com', 'ssllabs.com', 'hardenize.com', 'immuniweb.com', 'pentest-tools.com', 'hackerone.com', 'bugcrowd.com', 'portswigger.net', 'tryhackme.com', 'hackthebox.com', 'overthewire.org', 'picoctf.org', 'ctftime.org', 'vulnhub.com', 'exploit-db.com', 'cvedetails.com', 'nvd.nist.gov');
add('Security', ['OSINT'], 'shodan.io', 'censys.io', 'haveibeenpwned.com', 'virustotal.com', 'urlscan.io', 'securitytrails.com', 'dnsdumpster.com', 'spyse.com', 'binaryedge.io', 'greynoise.io', 'zoomeye.org', 'hunter.io', 'emailhippo.com', 'whois.domaintools.com');
add('Security', ['Firewalls'], 'pfsense.org', 'opnsense.org', 'openwrt.org', 'dd-wrt.com', 'vyos.io', 'ipfire.org', 'untangle.com', 'sophos.com', 'fortinet.com');
add('Security', ['DNS'], 'cloudflare.com/dns', '1.1.1.1', 'dns.google', 'quad9.net', 'opendns.com', 'cleanbrowsing.org', 'adguard-dns.io', 'nextdns.io', 'controld.com');

// ============================================================================
// Pets
// ============================================================================

add('Pets', ['Dogs'], 'akc.org', 'rover.com', 'barkbox.com', 'chewy.com', 'petfinder.com', 'adoptapet.com', 'dogfoodadvisor.com', 'whole-dog-journal.com', 'dogster.com', 'thedodo.com', 'cesarsway.com', 'clickertraining.com', 'positively.com', 'dogtraining.com', 'k9ofmine.com', 'barkpost.com', 'fetchpet.com', 'petinsurance.com', 'embrace.com', 'lemonade.com/pet', 'wagwalking.com', 'fi.co', 'whistlegps.com');
add('Pets', ['Cats'], 'catvills.com', 'catster.com', 'jackson-galaxy.com', 'thecatsite.com', 'catforum.com', 'pawsandeffect.com', 'kittenlady.org', 'alleycat.org', 'aspca.org', 'humanesociety.org');
add('Pets', ['Training'], 'clickertraining.com', 'karenpryoracademy.com', 'akc.org/training', 'puppyleaks.com');
add('Pets', ['Care'], 'petmd.com', 'veterinarypartner.com', 'aaha.org', 'avma.org');

// ============================================================================
// Home
// ============================================================================

add('Home', ['DIY'], 'instructables.com', 'makerspace.com', 'hackaday.com', 'familyhandyman.com', 'thisoldhouse.com', 'ana-white.com', 'diynetwork.com', 'hgtv.com', 'bobvila.com', 'doityourself.com', 'buildsomething.com', 'sawdustgirl.com', 'jayscustomcreations.com', 'fixthisbuildthat.com', 'ibuildit.ca', 'woodworking.com', 'woodmagazine.com', 'finewoodworking.com', 'popularwoodworking.com', 'lumberjocks.com', 'sawmillcreek.org');
add('Home', ['Garden'], 'almanac.com', 'gardenersworld.com', 'burpee.com', 'gardenweb.com', 'gardeners.com', 'monrovia.com', 'gardeningknowhow.com', 'extension.org', 'rhs.org.uk', 'gardenista.com', 'finegardening.com', 'epicgardening.com', 'migardener.com', 'plantcaretoday.com', 'dave-garden.com', 'seedsavers.org', 'johnnyseeds.com', 'rareseeds.com', 'prairiemoon.com');
add('Home', ['Smart Home'], 'home-assistant.io', 'smartthings.com', 'hubitat.com', 'scrypted.app', 'ifttt.com', 'homebridge.io', 'nodered.org', 'esphome.io', 'zigbee2mqtt.io', 'z-wave.com', 'matter-smarthome.de', 'csa-iot.org', 'theverge.com/smart-home', 'smarthomebeginner.com', 'automatedhome.co.uk', 'theambientlight.com');
add('Home', ['Organization'], 'konmari.com', 'containerstore.com', 'clutterbug.me', 'abeautifulmess.com', 'thehomeedit.com');
add('Home', ['Cleaning'], 'gocleanco.com', 'cleanmama.com', 'thespruce.com', 'apartmenttherapy.com');
add('Home', ['Repairs'], 'homedepot.com', 'lowes.com', 'fixitclub.com', 'structuretech.com');
add('Home', ['Decor'], 'houzz.com', 'architecturaldigest.com', 'dwell.com', 'designmilk.com', 'dezeen.com', 'designboom.com', 'yellowtrace.com.au', 'yatzer.com', 'designsponge.com', 'remodelista.com', 'thekitchn.com', 'domino.com', 'elledecor.com', 'housebeautiful.com', 'bhg.com', 'realsimple.com', 'marthastewart.com');

// ============================================================================
// Automotive
// ============================================================================

add('Automotive', ['Cars'], 'caranddriver.com', 'motortrend.com', 'autoblog.com', 'edmunds.com', 'kbb.com', 'cargurus.com', 'autotrader.com', 'jalopnik.com', 'thedrive.com', 'roadandtrack.com', 'topgear.com', 'carbuzz.com', 'throttlehouse.com', 'carsandbids.com', 'bringatrailer.com', 'carvana.com', 'vroom.com', 'truecar.com', 'carfax.com', 'cars.com', 'autotempest.com', 'iseecars.com', 'repairpal.com', 'yourmechanic.com');
add('Automotive', ['Electric'], 'electrek.co', 'insideevs.com', 'tesla.com', 'rivian.com', 'lucidmotors.com', 'ford.com/electric', 'chevrolet.com/electric', 'hyundai.com/electric', 'kia.com/electric', 'bmw.com/electric', 'mercedes-benz.com/electric', 'volkswagen.com/electric', 'plugshare.com', 'abetterrouteplanner.com', 'chargehub.com', 'openchargemap.org', 'evgo.com', 'chargepoint.com', 'electrifyamerica.com', 'blink.com');
add('Automotive', ['Self Driving'], 'comma.ai', 'waymo.com', 'cruise.com', 'nuro.ai', 'argo.ai', 'mobileye.com', 'tusimple.com', 'aurora.tech');
add('Automotive', ['Maintenance'], 'autozone.com', 'oreillyauto.com', 'advanceautoparts.com', 'rockauto.com', 'fcpeuro.com', 'ecstuning.com', 'bimrs.org');

// ============================================================================
// Photography
// ============================================================================

add('Photography', ['Cameras'], 'dpreview.com', 'petapixel.com', 'fstoppers.com', 'imaging-resource.com', 'photographylife.com', 'thephoblographer.com', 'lightstalking.com', 'digital-photography-school.com', 'kenrockwell.com', 'fredmiranda.com', 'dxomark.com', 'camerasize.com', 'photonstophotos.net', 'lensrentals.com', 'borrowlenses.com', 'mpb.com', 'keh.com', 'usedphotopro.com', 'adorama.com', 'bhphotovideo.com');
add('Photography', ['Editing'], 'lightroom.adobe.com', 'darktable.org', 'rawtherapee.com', 'affinity.serif.com', 'capture1.com', 'dxo.com', 'on1.com', 'luminar.ai', 'pixelmator.com', 'pixlr.com', 'snapseed.com', 'vsco.co', 'filmic-pro.com');
add('Photography', ['Analog'], 'filmdev.org', 'emulsive.org', 'lomography.com', '35mmc.com', 'japancamerahunter.com', 'casualphotophile.com', 'shootitwithfilm.com', 'analoguewonderland.co.uk', 'filmphotolab.com', 'thedarkroom.com', 'richardphotolab.com', 'northcoastphoto.com');
add('Photography', ['Scanning'], 'hamrick.com', 'silverfast.com', 'epson.com/scanners', 'plustek.com', 'negative.supply', 'valoi.co');

// ============================================================================
// Outdoors
// ============================================================================

add('Outdoors', ['Hiking'], 'alltrails.com', 'hikingproject.com', 'backpacker.com', 'trailrunproject.com', 'modernhiker.com', 'cleverhiker.com', 'sectionhiker.com', 'pmags.com', 'andrewskurka.com', 'halfwayanywhere.com', 'thehikinglife.com', 'thetrek.co', 'appalachiantrail.org', 'pcta.org', 'cdtsociety.org', 'americantrails.org');
add('Outdoors', ['Camping'], 'recreation.gov', 'reserveamerica.com', 'campendium.com', 'freecampsites.net', 'thedyrt.com', 'hipcamp.com', 'tentrr.com', 'harvesthosts.com', 'boondockerswelcome.com', 'ioverlander.com', 'ultimatecampgrounds.com', 'campgroundreviews.com');
add('Outdoors', ['Nature'], 'inaturalist.org', 'ebird.org', 'nps.gov', 'fs.usda.gov', 'blm.gov', 'fws.gov', 'audubon.org', 'allaboutbirds.org', 'merlin.allaboutbirds.org', 'xeno-canto.org', 'wildflower.org', 'calflora.org', 'plants.usda.gov', 'natureserve.org');
add('Outdoors', ['Trail Maps'], 'caltopo.com', 'gaiagps.com', 'avenza.com', 'fatmap.com', 'onxmaps.com', 'hillmap.com');

// ============================================================================
// Entertainment
// ============================================================================

add('Entertainment', ['Social Media'], 'twitter.com', 'x.com', 'instagram.com', 'tiktok.com', 'facebook.com', 'snapchat.com', 'threads.net', 'mastodon.social', 'bsky.app', 'bluesky.social', 'tumblr.com', 'pinterest.com', 'flickr.com', 'livejournal.com', 'diaspora.social', 'cohost.org', 'lemmy.world', 'kbin.social', 'fediverse.to', 'joinmastodon.org', 'pixelfed.org');
add('Entertainment', ['Humor'], 'theonion.com', 'xkcd.com', '9gag.com', 'ifunny.co', 'giphy.com', 'tenor.com', 'imgflip.com', 'knowyourmeme.com', 'thebabylonbee.com', 'clickhole.com', 'mcsweeneys.net', 'pointlesssites.com', 'theuselessweb.com', 'bored.com', 'boredpanda.com');
add('Entertainment', ['Comics'], 'webtoons.com', 'mangadex.org', 'comixology.com', 'gocomics.com', 'explosm.net', 'smbc-comics.com', 'questionablecontent.net', 'pbfcomics.com', 'existentialcomics.com', 'saturday-morning-breakfast-cereal.com', 'theoatmeal.com', 'dilbert.com', 'garfieldminusgarfield.net', 'thedoghousediaries.com');
add('Entertainment', ['Events'], 'eventbrite.com', 'meetup.com', 'ticketmaster.com', 'stubhub.com', 'seatgeek.com', 'vividseats.com', 'gametime.co', 'livenation.com', 'bandsintown.com', 'songkick.com', 'dice.fm', 'ra.co', 'residentadvisor.net');
add('Entertainment', ['Trivia'], 'sporcle.com', 'geoguessr.com', 'jetpunk.com', 'funtrivia.com', 'triviaplaza.com');

// ============================================================================
// Productivity
// ============================================================================

add('Productivity', ['Notes'], 'notion.so', 'obsidian.md', 'logseq.com', 'remnote.com', 'roamresearch.com', 'evernote.com', 'bear.app', 'craft.do', 'anytype.io', 'capacities.io', 'reflect.app', 'mem.ai', 'heptabase.com', 'tana.inc', 'scrintal.com', 'kosmik.app', 'milanote.com', 'mymind.com', 'raindrop.io', 'pocket.com', 'instapaper.com', 'omnivore.app', 'matter.md', 'readwise.io', 'glasp.co', 'hypothes.is', 'web.hypothes.is', 'getpolarized.io', 'supernotes.app', 'dendron.so', 'foam.github.io', 'silverbullet.md', 'siyuan.io', 'appflowy.io', 'standardnotes.com', 'joplinapp.org', 'simplenote.com', 'notesnook.com', 'cryptpad.org');
add('Productivity', ['Automation'], 'zapier.com', 'ifttt.com', 'make.com', 'n8n.io', 'pipedream.com', 'shortcuts.apple.com', 'activepieces.com', 'huginn.io', 'automate.io', 'tray.io', 'workato.com', 'parabola.io', 'retool.com', 'appsmith.com', 'budibase.com', 'tooljet.com', 'windmill.dev', 'temporal.io', 'prefect.io', 'dagster.io', 'airflow.apache.org');
add('Productivity', ['Apps'], 'setapp.com', 'alternativeto.net', 'slant.co', 'saashub.com', 'stackshare.io', 'g2.com', 'capterra.com', 'trustradius.com', 'getapp.com', 'sourceforge.net', 'fosshub.com');
add('Productivity', ['Cool Tools'], 'goblin.tools', 'twelve-labs.com', 'tally.so', 'airtable.com', 'coda.io', 'rows.com', 'smartsheet.com', 'baserow.io', 'nocodb.com', 'grist.org', 'grid.is', 'actiondesk.io', 'mathpix.com', 'wolfram.com', 'desmos.com', 'excalidraw.com', 'tldraw.com', 'eraser.io', 'diagrams.net', 'draw.io', 'lucidchart.com', 'mermaid.live', 'd2lang.com', 'whimsical.com');
add('Productivity', ['Workflow'], 'todoist.com', 'ticktick.com', 'things.app', 'omnifocus.com', 'reclaim.ai', 'sunsama.com', 'akiflow.com', 'morgen.so', 'usemotion.com', 'fantastical.app', 'busycal.com', 'calendly.com', 'cal.com', 'savvycal.com', 'tutanota.com/calendar', 'tweek.so', 'focusmate.com', 'forestapp.cc', 'toggl.com', 'clockify.me', 'harvesthq.com', 'everhour.com', 'wakatime.com');

// ============================================================================
// Writing
// ============================================================================

add('Writing', ['Blogging'], 'wordpress.com', 'wordpress.org', 'medium.com', 'ghost.org', 'hashnode.dev', 'dev.to', 'substack.com', 'bearblog.dev', 'micro.blog', 'write.as', 'svbtle.com', 'posthaven.com', 'telegra.ph', 'buttondown.email', 'revue.co', 'tinyletter.com', 'mailbrew.com', 'hey.com/world', 'mirror.xyz', 'paragraph.xyz', 'typefully.com', 'koala.sh', 'prose.sh', 'mataroa.blog', 'listed.to', 'blot.im', 'pika.page', 'super.so', 'potion.so', 'feather.so');
add('Writing', ['Technical'], 'gitbook.com', 'readme.com', 'docusaurus.io', 'mkdocs.org', 'readthedocs.org', 'docsify.js.org', 'vuepress.vuejs.org', 'nextra.site', 'starlight.astro.build', 'mintlify.com', 'archbee.com', 'slite.com', 'notion.so', 'tettra.com', 'guru.com', 'slab.com', 'helpjuice.com', 'document360.com');
add('Writing', ['Creative'], 'nanowrimo.org', 'reedsy.com', 'wattpad.com', 'scribophile.com', 'grammarly.com', 'hemingwayapp.com', 'prowritingaid.com', 'languagetool.org', 'quillbot.com', 'wordtune.com', 'ludwig.guru', 'writersdigest.com', 'thewritelife.com', 'masterclass.com/writing', 'lithub.com', 'electricliterature.com', 'duotrope.com', 'submittable.com', 'thejohnfox.com', 'writeroom.app', 'iawriter.com', 'ulysses.app', 'scrivener.com', 'dabblewriter.com', 'novlr.org');

// ============================================================================
// Art
// ============================================================================

add('Art', ['Visual'], 'artstation.com', 'deviantart.com', 'pixiv.net', 'newgrounds.com', 'society6.com', 'redbubble.com', 'etsy.com', 'saatchiart.com', 'artsy.net', 'artnet.com', '1stdibs.com', 'invaluable.com', 'catawiki.com', 'artfinder.com', 'singulart.com', 'artpal.com', 'fineartamerica.com', 'imagekind.com');
add('Art', ['Museums'], 'metmuseum.org', 'moma.org', 'nga.gov', 'artic.edu', 'louvre.fr', 'tate.org.uk', 'vam.ac.uk', 'britishmuseum.org', 'rijksmuseum.nl', 'hermitagemuseum.org', 'guggenheim.org', 'lacma.org', 'sfmoma.org', 'whitney.org', 'dia.org', 'newmuseum.org', 'walkerart.org', 'smk.dk', 'musee-orsay.fr', 'museodelprado.es', 'uffizi.it', 'artsandculture.google.com');
add('Art', ['Illustration'], 'procreate.com', 'clip-studio.com', 'krita.org', 'sketchbook.com', 'medibangpaint.com', 'pixilart.com', 'aseprite.org', 'lospec.com', 'opengameart.org', 'kenney.nl', 'itch.io/game-assets');

// ============================================================================
// Government
// ============================================================================

add('Government', ['Services'], 'usa.gov', 'whitehouse.gov', 'congress.gov', 'regulations.gov', 'grants.gov', 'usps.com', 'dmv.org', 'ssa.gov', 'irs.gov', 'medicare.gov', 'healthcare.gov', 'benefits.gov', 'studentaid.gov', 'fafsa.gov', 'travel.state.gov', 'uscis.gov', 'cbp.gov', 'dhs.gov', 'fbi.gov', 'justice.gov', 'sec.gov', 'ftc.gov', 'fcc.gov', 'fda.gov', 'usda.gov', 'dot.gov', 'hud.gov', 'va.gov', 'opm.gov', 'gsa.gov', 'loc.gov', 'archives.gov', 'data.gov', 'census.gov', 'bls.gov', 'bea.gov', 'federalreserve.gov', 'treasury.gov');
add('Government', ['Regulations'], 'law.cornell.edu', 'justia.com', 'findlaw.com', 'courtlistener.com', 'casetext.com', 'law.com', 'lawfaremedia.org', 'scotusblog.com');
add('Government', ['Policy'], 'brookings.edu', 'heritage.org', 'cato.org', 'rand.org', 'cfr.org', 'carnegieendowment.org', 'pewresearch.org', 'urban.org', 'aei.org', 'newamerica.org', 'nber.org');

// ============================================================================
// Fashion
// ============================================================================

add('Fashion', ['Style'], 'gq.com', 'vogue.com', 'elle.com', 'wwd.com', 'harpersbazaar.com', 'esquire.com', 'instyle.com', 'whowhatwear.com', 'thefashionspot.com', 'fashionista.com', 'highsnobiety.com', 'hypebeast.com', 'complex.com', 'grailed.com', 'ssense.com', 'endclothing.com', 'mrporter.com', 'matchesfashion.com', 'farfetch.com', 'net-a-porter.com', 'theoutnet.com', 'yoox.com');
add('Fashion', ['Menswear'], 'artofmanliness.com', 'putthison.com', 'primermagazine.com', 'dappered.com', 'effortlessgent.com', 'realmenrealstyle.com', 'permanentstyle.com', 'dieworkwear.com', 'heddels.com', 'rawrdenim.com', 'styleforum.net');
add('Fashion', ['Accessories'], 'hodinkee.com', 'fratellowatches.com', 'watchuseek.com', 'ablogtowatch.com', 'monochrome-watches.com', 'wornandwound.com', 'timeandtidewatches.com', 'watchtime.com', 'chrono24.com', 'watchfinder.com');

// ============================================================================
// Personal
// ============================================================================

add('Personal', ['Lifestyle'], 'lifehacker.com', 'apartmenttherapy.com', 'wirecutter.com', 'buzzfeed.com', 'refinery29.com', 'popsugar.com', 'self.com', 'wellandgood.com', 'byrdie.com', 'theeverygirl.com', 'theeverymom.com', 'manrepeller.com', 'cupcakesandcashmere.com', 'abeautifulmess.com');
add('Personal', ['Minimalism'], 'theminimalists.com', 'becomingminimalist.com', 'zenhabits.net', 'mnmlst.com', 'missminimalist.com', 'rowdykittens.com', 'exiledconsensus.com', 'nomoreharvarddebt.com');
add('Personal', ['Self Care'], 'greatist.com', 'mindbodygreen.com', 'goop.com', 'thegoodtrade.com', 'treehugger.com', 'earthhero.com');
add('Personal', ['Grooming'], 'birchbox.com', 'dollar-shave-club.com', 'harrys.com', 'manscaped.com', 'beardbrand.com', 'theartofshaving.com');
add('Personal', ['Routines'], 'jamesclear.com', 'calnewport.com', 'oliverburkeman.com', 'markmanson.net', 'waitbutwhy.com', 'farnamstreetblog.com', 'fs.blog', 'thestoic.life', 'dailystoic.com');

// ============================================================================
// Mycology
// ============================================================================

add('Mycology', ['Cultivation'], 'shroomery.org', 'mushroomexpert.com', 'fungi.com', 'northspore.com', 'fieldforest.net', 'fungiperfecti.com', 'mycohaus.com', 'sporestore.com', 'sporeworks.com', 'midwestgrowkits.com', 'mushbox.co', 'freshcap.com', 'grocycle.com', 'mycotopia.net');
add('Mycology', ['Identification'], 'inaturalist.org', 'mushroomobserver.org', 'mykoweb.com', 'mushroaming.com', 'wildmushroomhunting.org', 'foragersharvest.com', 'mushroom-appreciation.com', 'namyco.org', 'fungimag.com');
add('Mycology', ['Psychedelics'], 'erowid.org', 'maps.org', 'psychonautwiki.org', 'tripsit.me', 'thethirdwave.co', 'doubleblindmag.com', 'psychedelicscience.org', 'beckleyfoundation.org', 'usona.org', 'compasspathways.com', 'mindmedicines.com', 'entheonation.com', 'psychedelic.support', 'realitysandwich.com', 'shroomery.org/forums');


// ============================================================================
// Domain lookup
// ============================================================================

export function lookupDomain(rawDomain: string): DomainEntry | null {
  let domain = rawDomain.toLowerCase().trim();
  if (domain.startsWith('www.')) domain = domain.slice(4);

  // Exact match
  if (db.has(domain)) return db.get(domain)!;

  // Try stripping one subdomain level (e.g., docs.python.org -> python.org)
  const parts = domain.split('.');
  if (parts.length > 2) {
    const parent = parts.slice(1).join('.');
    if (db.has(parent)) return db.get(parent)!;

    // Try just the last two parts (e.g., sub.sub.example.com -> example.com)
    const tld2 = parts.slice(-2).join('.');
    if (db.has(tld2)) return db.get(tld2)!;
  }

  // TLD-based defaults
  if (domain.endsWith('.edu') || domain.endsWith('.ac.uk')) {
    return { category: 'Education', subcategories: ['Academic'] };
  }
  if (domain.endsWith('.gov') || domain.endsWith('.gov.uk') || domain.endsWith('.mil')) {
    return { category: 'Government', subcategories: ['Services'] };
  }

  return null;
}

export function getDomainDbSize(): number {
  return db.size;
}
