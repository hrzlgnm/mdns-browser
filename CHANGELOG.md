# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.13.1](https://github.com/hrzlgnm/mdns-browser/compare/v2.13.0...v2.13.1) (2027-01-02)


### Dependencies

* update dependency svelte to v5.63.1 ([#3268](https://github.com/hrzlgnm/mdns-browser/issues/3268)) ([de2fb1d](https://github.com/hrzlgnm/mdns-browser/commit/de2fb1da79dda8e259d5c27abcdbd0f6b7b8e4b9))
* update dependency typescript-eslint to v8.78.0 ([#3264](https://github.com/hrzlgnm/mdns-browser/issues/3264)) ([30ff278](https://github.com/hrzlgnm/mdns-browser/commit/30ff278be4c5e5b111b8c3a3207264a7221eb047))
* update dependency typescript-eslint to v8.79.0 ([#3266](https://github.com/hrzlgnm/mdns-browser/issues/3266)) ([22ec556](https://github.com/hrzlgnm/mdns-browser/commit/22ec556d501891c74fa8809427c3c9022bcbab82))
* update rust crate jiff to v1.2.0 ([#3267](https://github.com/hrzlgnm/mdns-browser/issues/3267)) ([157a66f](https://github.com/hrzlgnm/mdns-browser/commit/157a66f1cad2f3ed60e03e27e3ee258f432fa0b1))
* update taiki-e/install-action action to v2.91.15 ([#3263](https://github.com/hrzlgnm/mdns-browser/issues/3263)) ([ae8dde4](https://github.com/hrzlgnm/mdns-browser/commit/ae8dde488be828bc56888056c90cbec05a5e103e))
* update taiki-e/install-action action to v2.91.16 ([#3269](https://github.com/hrzlgnm/mdns-browser/issues/3269)) ([01f3409](https://github.com/hrzlgnm/mdns-browser/commit/01f340992a43f54c6344c26fd0b743cc84dc8671))

## [2.13.0](https://github.com/hrzlgnm/mdns-browser/compare/v2.12.0...v2.13.0) (2026-12-31)


### Features

* show and filter by all live subtypes of a service ([#3260](https://github.com/hrzlgnm/mdns-browser/issues/3260)) ([94a8022](https://github.com/hrzlgnm/mdns-browser/commit/94a8022d5c44a928bd30dc9443804d4c55d9fa94))


### Dependencies

* lock file maintenance ([#3262](https://github.com/hrzlgnm/mdns-browser/issues/3262)) ([f61f806](https://github.com/hrzlgnm/mdns-browser/commit/f61f8066f664b5908f90f69b2091462f9c8b2d2a))


### Continuous Integration

* anchor the release title match at its end ([#3261](https://github.com/hrzlgnm/mdns-browser/issues/3261)) ([ba73324](https://github.com/hrzlgnm/mdns-browser/commit/ba7332463201423c97ec3d731d4fd2b7cc962dcd))
* require the full release title to skip CI ([#3257](https://github.com/hrzlgnm/mdns-browser/issues/3257)) ([68717c6](https://github.com/hrzlgnm/mdns-browser/commit/68717c61c686acb1a88ab825d296204261bfad68))

## [2.12.0](https://github.com/hrzlgnm/mdns-browser/compare/v2.11.6...v2.12.0) (2026-12-31)


### Features

* rotate log files at 2 MiB and keep three older ones ([#3255](https://github.com/hrzlgnm/mdns-browser/issues/3255)) ([5ffb02a](https://github.com/hrzlgnm/mdns-browser/commit/5ffb02a939cf1ab60f97227754839351808bd973))


### Bug Fixes

* emit log colors only on stdout ([#3254](https://github.com/hrzlgnm/mdns-browser/issues/3254)) ([e973304](https://github.com/hrzlgnm/mdns-browser/commit/e973304926ce23658d2bf13b7aed1117d8ae9030))


### Dependencies

* lock file maintenance ([#3252](https://github.com/hrzlgnm/mdns-browser/issues/3252)) ([5206850](https://github.com/hrzlgnm/mdns-browser/commit/52068503af981470f398caab9d3d66b69e3dd32a))
* lock file maintenance ([#3256](https://github.com/hrzlgnm/mdns-browser/issues/3256)) ([427e973](https://github.com/hrzlgnm/mdns-browser/commit/427e9730c98e57b598578b33c737de51ee96465a))
* update dependency cargo-nextest to v0.9.155 ([#3249](https://github.com/hrzlgnm/mdns-browser/issues/3249)) ([46f8ea3](https://github.com/hrzlgnm/mdns-browser/commit/46f8ea32256640c259b8e88bab93ee4a93591347))
* update taiki-e/install-action action to v2.91.13 ([#3248](https://github.com/hrzlgnm/mdns-browser/issues/3248)) ([b5c5323](https://github.com/hrzlgnm/mdns-browser/commit/b5c532366934671c5df4da829551e6ebd6959537))
* update taiki-e/install-action action to v2.91.14 ([#3253](https://github.com/hrzlgnm/mdns-browser/issues/3253)) ([b336f93](https://github.com/hrzlgnm/mdns-browser/commit/b336f93c0fec031038da4225632add79429140ac))

## [2.11.6](https://github.com/hrzlgnm/mdns-browser/compare/v2.11.5...v2.11.6) (2026-12-29)


### Dependencies

* lock file maintenance ([#3245](https://github.com/hrzlgnm/mdns-browser/issues/3245)) ([57587c1](https://github.com/hrzlgnm/mdns-browser/commit/57587c19b1b81ee8f3bd3dfd80cf9c7314e7bdc7))
* update ghcr.io/hrzlgnm/tauri-builder-arch-aur:v1 docker digest to 2901aa1 ([#3243](https://github.com/hrzlgnm/mdns-browser/issues/3243)) ([8ee3cb4](https://github.com/hrzlgnm/mdns-browser/commit/8ee3cb411af50a12bdfb12842c110ee576f7a414))


### Continuous Integration

* add a root cargo workspace, CRAP gates and Codecov uploads ([#3247](https://github.com/hrzlgnm/mdns-browser/issues/3247)) ([671d5cb](https://github.com/hrzlgnm/mdns-browser/commit/671d5cb74389f4f133733768184ebc7f8f075f2a))

## [2.11.5](https://github.com/hrzlgnm/mdns-browser/compare/v2.11.4...v2.11.5) (2026-12-28)


### Dependencies

* lock file maintenance ([#3240](https://github.com/hrzlgnm/mdns-browser/issues/3240)) ([a6e61f8](https://github.com/hrzlgnm/mdns-browser/commit/a6e61f80c66a6f771218e3acc96497a5f5f0b84a))
* update archlinux:base-devel docker digest to 754e593 ([#3218](https://github.com/hrzlgnm/mdns-browser/issues/3218)) ([b18a68a](https://github.com/hrzlgnm/mdns-browser/commit/b18a68ab66ff36be65b1951179553b9721e33aca))
* update dependency @fontsource-variable/inter to v6 ([#3241](https://github.com/hrzlgnm/mdns-browser/issues/3241)) ([40a270e](https://github.com/hrzlgnm/mdns-browser/commit/40a270e02b6d0143f7058a89786e9a29419ec00b))
* update dependency @sveltejs/adapter-static to v4.0.2 ([#3231](https://github.com/hrzlgnm/mdns-browser/issues/3231)) ([f12a3f4](https://github.com/hrzlgnm/mdns-browser/commit/f12a3f4378ad89ccbaeef7b922c97c2272e1002b))
* update dependency @sveltejs/kit to v3.6.0 ([#3232](https://github.com/hrzlgnm/mdns-browser/issues/3232)) ([e00083f](https://github.com/hrzlgnm/mdns-browser/commit/e00083fd007d46658f40a81c657a6add1fc77fa4))
* update dependency @sveltejs/kit to v3.7.0 ([#3235](https://github.com/hrzlgnm/mdns-browser/issues/3235)) ([d1d3c71](https://github.com/hrzlgnm/mdns-browser/commit/d1d3c71fbdf5a307f8471fc8834be4f47a7208ef))
* update dependency @sveltejs/vite-plugin-svelte to v7.4.0 ([#3233](https://github.com/hrzlgnm/mdns-browser/issues/3233)) ([df36724](https://github.com/hrzlgnm/mdns-browser/commit/df36724777ddf8040068fc7de1a56204c6decf91))
* update dependency globals to v17.15.1 ([#3229](https://github.com/hrzlgnm/mdns-browser/issues/3229)) ([895bc96](https://github.com/hrzlgnm/mdns-browser/commit/895bc960767b36dc442dac673e1faeffc04fa5e3))
* update dependency sccache to v0.23.0 ([#3223](https://github.com/hrzlgnm/mdns-browser/issues/3223)) ([e64b54d](https://github.com/hrzlgnm/mdns-browser/commit/e64b54d2f64b6cf13467e538ffdd601c82993860))
* update dependency svelte to v5.62.0 ([#3221](https://github.com/hrzlgnm/mdns-browser/issues/3221)) ([358729c](https://github.com/hrzlgnm/mdns-browser/commit/358729c4faca01e92c4d326c5d22f227d6776b5f))
* update dependency svelte-check to v4.8.2 ([#3230](https://github.com/hrzlgnm/mdns-browser/issues/3230)) ([8a707b6](https://github.com/hrzlgnm/mdns-browser/commit/8a707b67cef285a64166b56358d9e661de93306b))
* update dependency typescript-eslint to v8.77.0 ([#3228](https://github.com/hrzlgnm/mdns-browser/issues/3228)) ([e4ade48](https://github.com/hrzlgnm/mdns-browser/commit/e4ade48c31563c1983caabfdb1e5f1d14ab0ce05))
* update dependency vite to v8.4.5 ([#3227](https://github.com/hrzlgnm/mdns-browser/issues/3227)) ([4df06a2](https://github.com/hrzlgnm/mdns-browser/commit/4df06a20bef7b4e588a776c528a0f1d3ad6a35cc))
* update dependency vite to v8.4.6 ([#3237](https://github.com/hrzlgnm/mdns-browser/issues/3237)) ([76c5711](https://github.com/hrzlgnm/mdns-browser/commit/76c571125d44cc81436f973b9777689871eaa45d))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 3187ff2 ([#3225](https://github.com/hrzlgnm/mdns-browser/issues/3225)) ([bdc5330](https://github.com/hrzlgnm/mdns-browser/commit/bdc533077ae1bedd04fb7b9dc1b04680833cba92))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to d2b6201 ([#3220](https://github.com/hrzlgnm/mdns-browser/issues/3220)) ([a163762](https://github.com/hrzlgnm/mdns-browser/commit/a16376294a4170709400ae1d60d34698d934c04f))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to f629282 ([#3226](https://github.com/hrzlgnm/mdns-browser/issues/3226)) ([a4008f8](https://github.com/hrzlgnm/mdns-browser/commit/a4008f8b36b4b62a6ed6a73b4afe72d1fc07831e))
* update hrzlgnm/actions action to v2.17.0 ([#3236](https://github.com/hrzlgnm/mdns-browser/issues/3236)) ([6525806](https://github.com/hrzlgnm/mdns-browser/commit/6525806d1cd4833b9110f0a88ebb82cd856be8cf))
* update pnpm to v12.31.0 ([#3239](https://github.com/hrzlgnm/mdns-browser/issues/3239)) ([8c0cde3](https://github.com/hrzlgnm/mdns-browser/commit/8c0cde31f15ae9c9521c6dc6040ce58199d75956))
* update rust crate tokio to v1.55.1 ([#3238](https://github.com/hrzlgnm/mdns-browser/issues/3238)) ([75ed81f](https://github.com/hrzlgnm/mdns-browser/commit/75ed81f640e3373af34711985a9e648f5d321903))


### Miscellaneous Chores

* add gpg to the ubuntu builder image ([#3224](https://github.com/hrzlgnm/mdns-browser/issues/3224)) ([e1619ba](https://github.com/hrzlgnm/mdns-browser/commit/e1619bab910879bd94c98f1e4041d2bb242cf3b8))
* add the tray icon library to the builder images ([#3222](https://github.com/hrzlgnm/mdns-browser/issues/3222)) ([96a5f71](https://github.com/hrzlgnm/mdns-browser/commit/96a5f71063d67610935f306c6c90aeea809eb7fc))
* migrate class directives to class attributes ([#3242](https://github.com/hrzlgnm/mdns-browser/issues/3242)) ([902754c](https://github.com/hrzlgnm/mdns-browser/commit/902754cd286d72ebc7ff7829beea925d810e6273))


### Continuous Integration

* use shared Tauri builder images ([#3234](https://github.com/hrzlgnm/mdns-browser/issues/3234)) ([33d430b](https://github.com/hrzlgnm/mdns-browser/commit/33d430bcad4f372e0e0a1970ffcef836a63eeade))

## [2.11.4](https://github.com/hrzlgnm/mdns-browser/compare/v2.11.3...v2.11.4) (2026-12-21)


### Bug Fixes

* pass the WebKitGTK version to the NVIDIA quirk ([#3216](https://github.com/hrzlgnm/mdns-browser/issues/3216)) ([d4b27ee](https://github.com/hrzlgnm/mdns-browser/commit/d4b27ee61729e78d043a91f35835a9d7abb68813))


### Dependencies

* lock file maintenance ([#3186](https://github.com/hrzlgnm/mdns-browser/issues/3186)) ([d4412ac](https://github.com/hrzlgnm/mdns-browser/commit/d4412ac8fda28ecdee33959558f8e31a0b49e685))
* lock file maintenance ([#3213](https://github.com/hrzlgnm/mdns-browser/issues/3213)) ([eaefb35](https://github.com/hrzlgnm/mdns-browser/commit/eaefb35f1ba130c92cc2f0a1eb974da168edcc4b))
* lock file maintenance ([#3217](https://github.com/hrzlgnm/mdns-browser/issues/3217)) ([3283505](https://github.com/hrzlgnm/mdns-browser/commit/3283505981633c5acb8e195afa75ce0d7e3939b8))
* update archlinux:base-devel docker digest to 77c2501 ([#3192](https://github.com/hrzlgnm/mdns-browser/issues/3192)) ([aeb976a](https://github.com/hrzlgnm/mdns-browser/commit/aeb976a73ba8324a031c6ed045a63d1b73cc1621))
* update dependency @sveltejs/kit to v3.5.3 ([#3202](https://github.com/hrzlgnm/mdns-browser/issues/3202)) ([d31aa24](https://github.com/hrzlgnm/mdns-browser/commit/d31aa2418bd20d7f65ebf4e7c823e614805f03df))
* update dependency @sveltejs/load-config to v0.2.4 ([#3189](https://github.com/hrzlgnm/mdns-browser/issues/3189)) ([c301e57](https://github.com/hrzlgnm/mdns-browser/commit/c301e574b9f30cb299624549a0d9fe17ba7757d1))
* update dependency @types/node to v26.6.12 ([#3185](https://github.com/hrzlgnm/mdns-browser/issues/3185)) ([fd9ea48](https://github.com/hrzlgnm/mdns-browser/commit/fd9ea489271ce1c1bba6aff4dbe60d1d983d07f4))
* update dependency cargo-nextest to v0.9.154 ([#3193](https://github.com/hrzlgnm/mdns-browser/issues/3193)) ([95ffe26](https://github.com/hrzlgnm/mdns-browser/commit/95ffe2628aab023b6bbf751f05f8ac3558649b4d))
* update dependency eslint to v10.17.0 ([#3190](https://github.com/hrzlgnm/mdns-browser/issues/3190)) ([4fd130b](https://github.com/hrzlgnm/mdns-browser/commit/4fd130b16972fde4618b864b9df4263f5639cb7e))
* update dependency prettier to v3.10.3 ([#3200](https://github.com/hrzlgnm/mdns-browser/issues/3200)) ([9d863d4](https://github.com/hrzlgnm/mdns-browser/commit/9d863d4ccce3956983c118fce958593ba6f9f902))
* update dependency sccache to v0.22.0 ([#3209](https://github.com/hrzlgnm/mdns-browser/issues/3209)) ([fdca9b7](https://github.com/hrzlgnm/mdns-browser/commit/fdca9b7e03ee55f1ad793517f3c2df967f76a7fd))
* update dependency svelte to v5.61.0 ([#3199](https://github.com/hrzlgnm/mdns-browser/issues/3199)) ([71fa285](https://github.com/hrzlgnm/mdns-browser/commit/71fa285036b02ef4bcbc167bf9c4e4b96788327d))
* update dependency svelte to v5.61.1 ([#3207](https://github.com/hrzlgnm/mdns-browser/issues/3207)) ([42a8711](https://github.com/hrzlgnm/mdns-browser/commit/42a87115c0f7a9a1b67a7469586959742bb1be0f))
* update dependency svelte-check to v4.8.0 ([#3191](https://github.com/hrzlgnm/mdns-browser/issues/3191)) ([c3f1e8b](https://github.com/hrzlgnm/mdns-browser/commit/c3f1e8bc58cab77bb42d4a63aaf9071478848ace))
* update dependency svelte-check to v4.8.1 ([#3206](https://github.com/hrzlgnm/mdns-browser/issues/3206)) ([0801026](https://github.com/hrzlgnm/mdns-browser/commit/08010263e70b324a3215f1def447b1974fba241c))
* update dependency typescript-eslint to v8.76.0 ([#3204](https://github.com/hrzlgnm/mdns-browser/issues/3204)) ([9f9bcc6](https://github.com/hrzlgnm/mdns-browser/commit/9f9bcc665cbf9984a8662239140548e8b18587d6))
* update dependency unplugin-icons to v24.0.1 ([#3198](https://github.com/hrzlgnm/mdns-browser/issues/3198)) ([ddca27a](https://github.com/hrzlgnm/mdns-browser/commit/ddca27ace7cba1c16ce12035785d47b54e488d12))
* update dependency vite to v8.4.3 ([#3201](https://github.com/hrzlgnm/mdns-browser/issues/3201)) ([a89e8f7](https://github.com/hrzlgnm/mdns-browser/commit/a89e8f7df276e67021491ed1df7a3efc21455254))
* update dependency vite to v8.4.4 ([#3208](https://github.com/hrzlgnm/mdns-browser/issues/3208)) ([aa5c032](https://github.com/hrzlgnm/mdns-browser/commit/aa5c032a293437714f8cd59b124b02386dc4d91f))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to a42e92a ([#3194](https://github.com/hrzlgnm/mdns-browser/issues/3194)) ([50a6322](https://github.com/hrzlgnm/mdns-browser/commit/50a6322fee4f4fc8b6618aba830c7c12a6e678e0))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to b774611 ([#3196](https://github.com/hrzlgnm/mdns-browser/issues/3196)) ([9e3b938](https://github.com/hrzlgnm/mdns-browser/commit/9e3b9381a2023675e85bdc8b24d7b0b7952e1434))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 68c494a ([#3197](https://github.com/hrzlgnm/mdns-browser/issues/3197)) ([07d79b4](https://github.com/hrzlgnm/mdns-browser/commit/07d79b49293862d65c10915e91bf826dd839781d))
* update googleapis/release-please-action digest to 27f1e90 ([#3205](https://github.com/hrzlgnm/mdns-browser/issues/3205)) ([0f71b88](https://github.com/hrzlgnm/mdns-browser/commit/0f71b88aca85d118db560aeaa85e1c47e9d9ebc2))
* update googleapis/release-please-action digest to 551209b ([#3188](https://github.com/hrzlgnm/mdns-browser/issues/3188)) ([27ae762](https://github.com/hrzlgnm/mdns-browser/commit/27ae762da01f3b64ac85d7309215ca116b83ffed))
* update pnpm to v12.29.0 ([#3184](https://github.com/hrzlgnm/mdns-browser/issues/3184)) ([616f7d3](https://github.com/hrzlgnm/mdns-browser/commit/616f7d3086409194eae3d789eddcc08b30ee0190))
* update pnpm to v12.30.0 ([#3210](https://github.com/hrzlgnm/mdns-browser/issues/3210)) ([6e8c8cd](https://github.com/hrzlgnm/mdns-browser/commit/6e8c8cd08bfda18ad6b858bd15804a8703720c27))
* update pnpm to v12.30.1 ([#3211](https://github.com/hrzlgnm/mdns-browser/issues/3211)) ([5beb411](https://github.com/hrzlgnm/mdns-browser/commit/5beb4111db91fd013348342661e8f73f0fb70c92))
* update rust crate tokio to v1.55.0 ([#3212](https://github.com/hrzlgnm/mdns-browser/issues/3212)) ([1903b2a](https://github.com/hrzlgnm/mdns-browser/commit/1903b2ac64145f160938588efbe3d343f820a7e7))
* update rust crate webkit2gtk-nvidia-quirk to v2.4.0 ([#3215](https://github.com/hrzlgnm/mdns-browser/issues/3215)) ([f850bd2](https://github.com/hrzlgnm/mdns-browser/commit/f850bd2823371f58b9de1b543bb761adc5d54103))
* update tauri monorepo ([#3182](https://github.com/hrzlgnm/mdns-browser/issues/3182)) ([6456fa1](https://github.com/hrzlgnm/mdns-browser/commit/6456fa18747e1f9930883f927812e6cc2b687524))
* update tauri-apps/tauri-action action to v1.0.1 ([#3203](https://github.com/hrzlgnm/mdns-browser/issues/3203)) ([8b82ac0](https://github.com/hrzlgnm/mdns-browser/commit/8b82ac0b45ebedf6f4321398d741f2d19eaabfff))


### Continuous Integration

* add PR title check workflow ([#3195](https://github.com/hrzlgnm/mdns-browser/issues/3195)) ([ab1572f](https://github.com/hrzlgnm/mdns-browser/commit/ab1572f4117c5ca7e2e5cb790ba727ec4fc86866))
* key the PR concurrency group on the base commit too ([#3187](https://github.com/hrzlgnm/mdns-browser/issues/3187)) ([381f379](https://github.com/hrzlgnm/mdns-browser/commit/381f3793079dc4e730194862210218ef868f7674))
* stop cancelled runs leaving failed required checks ([#3214](https://github.com/hrzlgnm/mdns-browser/issues/3214)) ([79ab9fe](https://github.com/hrzlgnm/mdns-browser/commit/79ab9fef1a654450f503307dab7ffa99aa7f50df))

## [2.11.3](https://github.com/hrzlgnm/mdns-browser/compare/v2.11.2...v2.11.3) (2026-12-12)


### Bug Fixes

* name AUR signature source .sig so makepkg verifies it ([#3180](https://github.com/hrzlgnm/mdns-browser/issues/3180)) ([5cd56f1](https://github.com/hrzlgnm/mdns-browser/commit/5cd56f1166acc44d43e2631a1d6303f5e3d8f734))


### Dependencies

* lock file maintenance ([#3181](https://github.com/hrzlgnm/mdns-browser/issues/3181)) ([b4b5a0d](https://github.com/hrzlgnm/mdns-browser/commit/b4b5a0d6610e3d9b7b10a56e8735a2fd0e529466))
* update dependency @sveltejs/kit to v3.5.1 ([#3173](https://github.com/hrzlgnm/mdns-browser/issues/3173)) ([e87424d](https://github.com/hrzlgnm/mdns-browser/commit/e87424d08c3bddaabb2a9cf1107a0dca149e2e1e))
* update dependency @sveltejs/kit to v3.5.2 ([#3176](https://github.com/hrzlgnm/mdns-browser/issues/3176)) ([946e8f6](https://github.com/hrzlgnm/mdns-browser/commit/946e8f682df7ea8d84bc2daa48660e104dd15b56))
* update dependency eslint-config-prettier to v10.2.0 ([#3178](https://github.com/hrzlgnm/mdns-browser/issues/3178)) ([0aca228](https://github.com/hrzlgnm/mdns-browser/commit/0aca2282f16a53ef1764f6d6b780a95ab929b001))
* update dependency typescript-eslint to v8.75.0 ([#3174](https://github.com/hrzlgnm/mdns-browser/issues/3174)) ([7bee416](https://github.com/hrzlgnm/mdns-browser/commit/7bee4164bf3b467335643d2e9df2cdfbc861742d))
* update dependency vite to v8.4.2 ([#3177](https://github.com/hrzlgnm/mdns-browser/issues/3177)) ([568d7c6](https://github.com/hrzlgnm/mdns-browser/commit/568d7c6851c36dbeda0b4fc4c40123b50ea57579))
* update dtolnay/rust-toolchain digest to e3de266 ([#3170](https://github.com/hrzlgnm/mdns-browser/issues/3170)) ([bf49862](https://github.com/hrzlgnm/mdns-browser/commit/bf49862feeb89cee35350024a3849738dc7fc49b))
* update googleapis/release-please-action digest to 668c1de ([#3171](https://github.com/hrzlgnm/mdns-browser/issues/3171)) ([6d087da](https://github.com/hrzlgnm/mdns-browser/commit/6d087da00097f54d0901db1a9d0c3960ce32789c))
* update pnpm to v12.28.0 ([#3175](https://github.com/hrzlgnm/mdns-browser/issues/3175)) ([59b0273](https://github.com/hrzlgnm/mdns-browser/commit/59b02733d0407d41d845e99e1599b3e53f3c3e59))
* update rust crate tokio to v1.54.2 ([#3179](https://github.com/hrzlgnm/mdns-browser/issues/3179)) ([33daa52](https://github.com/hrzlgnm/mdns-browser/commit/33daa523948a2535c8b775be958ffd7a87920e25))

## [2.11.2](https://github.com/hrzlgnm/mdns-browser/compare/v2.11.1...v2.11.2) (2026-12-09)


### Dependencies

* lock file maintenance ([#3167](https://github.com/hrzlgnm/mdns-browser/issues/3167)) ([3cf2727](https://github.com/hrzlgnm/mdns-browser/commit/3cf27272935ce595be03ffbd2d3110e63fff318c))
* lock file maintenance ([#3169](https://github.com/hrzlgnm/mdns-browser/issues/3169)) ([e8c9cb1](https://github.com/hrzlgnm/mdns-browser/commit/e8c9cb16028500427a999ffab53d535baa14aeba))
* update archlinux:base-devel docker digest to 4ae2382 ([#3160](https://github.com/hrzlgnm/mdns-browser/issues/3160)) ([d0e2a8e](https://github.com/hrzlgnm/mdns-browser/commit/d0e2a8e948afaa90f1e813f1d451063418a68196))
* update dependency @fontsource-variable/inter to v5.3.1 ([#3166](https://github.com/hrzlgnm/mdns-browser/issues/3166)) ([9af236c](https://github.com/hrzlgnm/mdns-browser/commit/9af236c9d6ae6274665f3fd1fe1ca138389f4db9))
* update dependency @sveltejs/kit to v3.5.0 ([#3159](https://github.com/hrzlgnm/mdns-browser/issues/3159)) ([938da2b](https://github.com/hrzlgnm/mdns-browser/commit/938da2bf2530d931c2af5ef0053587256181614b))
* update dependency @sveltejs/vite-plugin-svelte to v7.3.3 ([#3153](https://github.com/hrzlgnm/mdns-browser/issues/3153)) ([b7fb29e](https://github.com/hrzlgnm/mdns-browser/commit/b7fb29e44182b35779e8b9779162791e58c9fdb2))
* update dependency prettier to v3.10.2 ([#3154](https://github.com/hrzlgnm/mdns-browser/issues/3154)) ([c3e12e4](https://github.com/hrzlgnm/mdns-browser/commit/c3e12e42d04ad93bfe629764c9169ade39bc19c3))
* update dependency svelte to v5.60.0 ([#3151](https://github.com/hrzlgnm/mdns-browser/issues/3151)) ([b394ce4](https://github.com/hrzlgnm/mdns-browser/commit/b394ce4e5e36f4a0072176d624d7d2193a76f596))
* update dependency svelte to v5.60.1 ([#3155](https://github.com/hrzlgnm/mdns-browser/issues/3155)) ([045bf9c](https://github.com/hrzlgnm/mdns-browser/commit/045bf9ccd8458c2c46e36e755534e36efd6eec1b))
* update dependency svelte to v5.60.2 ([#3157](https://github.com/hrzlgnm/mdns-browser/issues/3157)) ([3efeb16](https://github.com/hrzlgnm/mdns-browser/commit/3efeb16d78529d63b15157ffe2d73f1118a156f6))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to afb34c7 ([#3161](https://github.com/hrzlgnm/mdns-browser/issues/3161)) ([3cdd33d](https://github.com/hrzlgnm/mdns-browser/commit/3cdd33d3a0ae6450374fe6700e3e3513a97f3208))
* update googleapis/release-please-action digest to 21a2b05 ([#3162](https://github.com/hrzlgnm/mdns-browser/issues/3162)) ([5a2f190](https://github.com/hrzlgnm/mdns-browser/commit/5a2f190a49b242972cb4380933c6da672ea4d4b9))
* update pnpm to v12.27.0 ([#3164](https://github.com/hrzlgnm/mdns-browser/issues/3164)) ([44a578d](https://github.com/hrzlgnm/mdns-browser/commit/44a578d7a1361019a8b6310e96a34afb7c158b52))
* update rust crate jiff to v1.1.1 ([#3165](https://github.com/hrzlgnm/mdns-browser/issues/3165)) ([963f1ea](https://github.com/hrzlgnm/mdns-browser/commit/963f1ea06fc025ec43b02a7c8f8ffbea0cdfe30a))
* update rust crate serde to v1.0.230 ([#3163](https://github.com/hrzlgnm/mdns-browser/issues/3163)) ([72ff5a2](https://github.com/hrzlgnm/mdns-browser/commit/72ff5a2fedbc0d097e382b4e04a2fe5d132aab48))
* update rust crate serde_json to v1.0.156 ([#3156](https://github.com/hrzlgnm/mdns-browser/issues/3156)) ([723f04d](https://github.com/hrzlgnm/mdns-browser/commit/723f04d59797793c6b37105ed2eccc40c065299d))
* update rust crate serde_json to v1.0.157 ([#3158](https://github.com/hrzlgnm/mdns-browser/issues/3158)) ([86b36ec](https://github.com/hrzlgnm/mdns-browser/commit/86b36ec8319386fdfd8fd5546c23090d3f792c3b))
* update tauri-plugin-mdns to v0.5.2 ([#3168](https://github.com/hrzlgnm/mdns-browser/issues/3168)) ([12537f8](https://github.com/hrzlgnm/mdns-browser/commit/12537f814977d35e4a253e985be5490cbbc3153e))

## [2.11.1](https://github.com/hrzlgnm/mdns-browser/compare/v2.11.0...v2.11.1) (2026-12-05)


### Dependencies

* lock file maintenance ([#3147](https://github.com/hrzlgnm/mdns-browser/issues/3147)) ([9809292](https://github.com/hrzlgnm/mdns-browser/commit/98092922fcd297c84865e53511e79d424cb6b889))
* lock file maintenance ([#3150](https://github.com/hrzlgnm/mdns-browser/issues/3150)) ([12872bf](https://github.com/hrzlgnm/mdns-browser/commit/12872bf8f46db889c5e81e6d422b45432c9938bf))
* replace unmaintained chrono with jiff ([#3145](https://github.com/hrzlgnm/mdns-browser/issues/3145)) ([3e9150f](https://github.com/hrzlgnm/mdns-browser/commit/3e9150fe3aab3154592acc70afdd12a142af59e8))
* update dependency sccache to v0.21.0 ([#3146](https://github.com/hrzlgnm/mdns-browser/issues/3146)) ([24b1189](https://github.com/hrzlgnm/mdns-browser/commit/24b11891872138308a3f372e06fd321e495338e2))
* update dependency vite to v8.4.1 ([#3148](https://github.com/hrzlgnm/mdns-browser/issues/3148)) ([b433483](https://github.com/hrzlgnm/mdns-browser/commit/b433483193d0508007e089bf32e8be11ce3ddfa4))
* update pnpm to v12.26.0 ([#3149](https://github.com/hrzlgnm/mdns-browser/issues/3149)) ([e82f761](https://github.com/hrzlgnm/mdns-browser/commit/e82f7619469363103c81b33e9f8235719ad49706))


### Code Refactoring

* remove the temporary signature-availability probe ([#3143](https://github.com/hrzlgnm/mdns-browser/issues/3143)) ([6eddb23](https://github.com/hrzlgnm/mdns-browser/commit/6eddb232d961db4f01b6580cf931e2370cadb4dd))

## [2.11.0](https://github.com/hrzlgnm/mdns-browser/compare/v2.10.1...v2.11.0) (2026-12-04)


### Features

* sign AUR packages and release artifacts with project GPG key ([#3138](https://github.com/hrzlgnm/mdns-browser/issues/3138)) ([aa0f46f](https://github.com/hrzlgnm/mdns-browser/commit/aa0f46f53e13cc49d487a0af9833a9a53df65f07))


### Dependencies

* lock file maintenance ([#3142](https://github.com/hrzlgnm/mdns-browser/issues/3142)) ([0dd33e7](https://github.com/hrzlgnm/mdns-browser/commit/0dd33e7b13a61bda69080c98ba1da905c14fe241))
* update dependency globals to v17.15.0 ([#3139](https://github.com/hrzlgnm/mdns-browser/issues/3139)) ([97fac15](https://github.com/hrzlgnm/mdns-browser/commit/97fac15b90295e912eb6d26e8122855b89fdb8f2))
* update hrzlgnm/actions action to v2.16.0 ([#3140](https://github.com/hrzlgnm/mdns-browser/issues/3140)) ([33df9f2](https://github.com/hrzlgnm/mdns-browser/commit/33df9f2764a1b4c06668c6c78276019d163b3bf0))


### Miscellaneous Chores

* gate linux-only deps and deny unused_dependencies ([#3135](https://github.com/hrzlgnm/mdns-browser/issues/3135)) ([447b5f9](https://github.com/hrzlgnm/mdns-browser/commit/447b5f984ddc2c4851f03ce86a60390ae61d3ab3))

## [2.10.1](https://github.com/hrzlgnm/mdns-browser/compare/v2.10.0...v2.10.1) (2026-12-03)


### Bug Fixes

* cache the Gradle wrapper and key on all cache inputs ([#3084](https://github.com/hrzlgnm/mdns-browser/issues/3084)) ([f94e701](https://github.com/hrzlgnm/mdns-browser/commit/f94e7012dd66343ce3022c658d59df0df457425b))


### Dependencies

* lock file maintenance ([#3093](https://github.com/hrzlgnm/mdns-browser/issues/3093)) ([7f60681](https://github.com/hrzlgnm/mdns-browser/commit/7f606819d7a303115c5fc0bfcc518896b97300f7))
* lock file maintenance ([#3116](https://github.com/hrzlgnm/mdns-browser/issues/3116)) ([cea3a70](https://github.com/hrzlgnm/mdns-browser/commit/cea3a70cacd010b737b75235c75b6aafb9092b8a))
* lock file maintenance ([#3129](https://github.com/hrzlgnm/mdns-browser/issues/3129)) ([dcf0528](https://github.com/hrzlgnm/mdns-browser/commit/dcf0528d02ef605734170542127e06241edbfe4f))
* lock file maintenance ([#3131](https://github.com/hrzlgnm/mdns-browser/issues/3131)) ([4e094c2](https://github.com/hrzlgnm/mdns-browser/commit/4e094c2b4b242dfad7a0e639cec0e0120b20898c))
* update anchore/scan-action action to v7.4.3 ([#3096](https://github.com/hrzlgnm/mdns-browser/issues/3096)) ([4799122](https://github.com/hrzlgnm/mdns-browser/commit/479912251a0c3b18995dc2f0f0fdcb56bb395275))
* update archlinux:base-devel docker digest to 25f1077 ([#3119](https://github.com/hrzlgnm/mdns-browser/issues/3119)) ([a7209d5](https://github.com/hrzlgnm/mdns-browser/commit/a7209d5ad902679987a7c060c55422b1ccc466df))
* update archlinux:base-devel docker digest to 949ecb1 ([#3098](https://github.com/hrzlgnm/mdns-browser/issues/3098)) ([2e48463](https://github.com/hrzlgnm/mdns-browser/commit/2e48463b9638f7f2c50de50aba5db79d7a455030))
* update dependency @sveltejs/kit to v3.2.1 ([#3086](https://github.com/hrzlgnm/mdns-browser/issues/3086)) ([66232be](https://github.com/hrzlgnm/mdns-browser/commit/66232be4900eedb43383b192d46e0fb616af148c))
* update dependency @sveltejs/kit to v3.3.0 ([#3087](https://github.com/hrzlgnm/mdns-browser/issues/3087)) ([72f26b0](https://github.com/hrzlgnm/mdns-browser/commit/72f26b0707a9d259c7162c07cac849be7816c7e6))
* update dependency @sveltejs/kit to v3.3.1 ([#3088](https://github.com/hrzlgnm/mdns-browser/issues/3088)) ([0e6f37d](https://github.com/hrzlgnm/mdns-browser/commit/0e6f37dbe69f129faed2e0c3d79b7e87d49f38b9))
* update dependency @sveltejs/kit to v3.4.0 ([#3092](https://github.com/hrzlgnm/mdns-browser/issues/3092)) ([7e70db7](https://github.com/hrzlgnm/mdns-browser/commit/7e70db7ccd91d6fcff7a00d9632314600319d98d))
* update dependency @sveltejs/kit to v3.4.1 ([#3113](https://github.com/hrzlgnm/mdns-browser/issues/3113)) ([7faa496](https://github.com/hrzlgnm/mdns-browser/commit/7faa496578a00d2a3031510703d84b5f54569082))
* update dependency @sveltejs/vite-plugin-svelte to v7.3.2 ([#3105](https://github.com/hrzlgnm/mdns-browser/issues/3105)) ([2186bdd](https://github.com/hrzlgnm/mdns-browser/commit/2186bddbb2656a6e3c455ecf3c802875926e0240))
* update dependency @tauri-apps/api to v2.13.0 ([#3110](https://github.com/hrzlgnm/mdns-browser/issues/3110)) ([4cae9c7](https://github.com/hrzlgnm/mdns-browser/commit/4cae9c74108880a02e853e4504e023dec56efdd8))
* update dependency @types/node to v26.6.10 ([#3108](https://github.com/hrzlgnm/mdns-browser/issues/3108)) ([2e35fed](https://github.com/hrzlgnm/mdns-browser/commit/2e35fedb11547cb9e54ffe359aee38c5d42e1479))
* update dependency @types/node to v26.6.11 ([#3114](https://github.com/hrzlgnm/mdns-browser/issues/3114)) ([7e693f7](https://github.com/hrzlgnm/mdns-browser/commit/7e693f777698cc09ae797c52b3c6a86227b77bc5))
* update dependency @types/node to v26.6.7 ([#3107](https://github.com/hrzlgnm/mdns-browser/issues/3107)) ([2abb147](https://github.com/hrzlgnm/mdns-browser/commit/2abb147f8645fa2c26327aba24d013e26d9942da))
* update dependency cargo-auditable to v0.7.8 ([#3103](https://github.com/hrzlgnm/mdns-browser/issues/3103)) ([281ae7e](https://github.com/hrzlgnm/mdns-browser/commit/281ae7e9517ea8e228decf44a0afca0601d490e4))
* update dependency eslint to v10.16.0 ([#3118](https://github.com/hrzlgnm/mdns-browser/issues/3118)) ([bb8791c](https://github.com/hrzlgnm/mdns-browser/commit/bb8791ce504707b6a56807da3da016d1e849a8a2))
* update dependency eslint-config-prettier to v10.1.9 ([#3117](https://github.com/hrzlgnm/mdns-browser/issues/3117)) ([aa670b9](https://github.com/hrzlgnm/mdns-browser/commit/aa670b944cef213f4447490c270aa94050fe4f08))
* update dependency prettier-plugin-svelte to v4.2.0 ([#3089](https://github.com/hrzlgnm/mdns-browser/issues/3089)) ([b86963b](https://github.com/hrzlgnm/mdns-browser/commit/b86963bda16b76c68b0c86fb33ce9330fa832d7e))
* update dependency sccache to v0.20.0 ([#3095](https://github.com/hrzlgnm/mdns-browser/issues/3095)) ([8f89803](https://github.com/hrzlgnm/mdns-browser/commit/8f89803deb1e120aa000aee850e7f950b48c7f2c))
* update dependency sccache to v0.20.1 ([#3101](https://github.com/hrzlgnm/mdns-browser/issues/3101)) ([8df05dc](https://github.com/hrzlgnm/mdns-browser/commit/8df05dc959931b975c8aa1c1d64cd3b7448237e5))
* update dependency svelte to v5.58.0 ([#3091](https://github.com/hrzlgnm/mdns-browser/issues/3091)) ([4e9d742](https://github.com/hrzlgnm/mdns-browser/commit/4e9d7420acf2c981861d5e4367cca44fab5a4f61))
* update dependency svelte to v5.58.1 ([#3094](https://github.com/hrzlgnm/mdns-browser/issues/3094)) ([cec47f7](https://github.com/hrzlgnm/mdns-browser/commit/cec47f7da476574e27dbf98a512c33f82294e8e0))
* update dependency svelte to v5.59.1 ([#3097](https://github.com/hrzlgnm/mdns-browser/issues/3097)) ([1fd71f5](https://github.com/hrzlgnm/mdns-browser/commit/1fd71f53e168f740f68ea8503afda0ee6151e19d))
* update dependency svelte to v5.59.2 ([#3112](https://github.com/hrzlgnm/mdns-browser/issues/3112)) ([e2d522b](https://github.com/hrzlgnm/mdns-browser/commit/e2d522b760a87ce63c5a643347b133abccc1cdd4))
* update dependency svelte-check to v4.7.9 ([#3130](https://github.com/hrzlgnm/mdns-browser/issues/3130)) ([8951fc6](https://github.com/hrzlgnm/mdns-browser/commit/8951fc6471567e3f17da98531dd2ec7576c54da3))
* update dependency typescript-eslint to v8.74.0 ([#3106](https://github.com/hrzlgnm/mdns-browser/issues/3106)) ([31df057](https://github.com/hrzlgnm/mdns-browser/commit/31df057e772bc443f5b378f805b4198513be5a9e))
* update dependency vite to v8.4.0 ([#3115](https://github.com/hrzlgnm/mdns-browser/issues/3115)) ([63d1018](https://github.com/hrzlgnm/mdns-browser/commit/63d1018753a725a972055bf6181eb4828ed58eee))
* update dependency vitest to v5.1.1 ([#3090](https://github.com/hrzlgnm/mdns-browser/issues/3090)) ([a3e8fb1](https://github.com/hrzlgnm/mdns-browser/commit/a3e8fb107f410a51c1c71a43f1952519c329252b))
* update dependency vitest to v5.1.2 ([#3109](https://github.com/hrzlgnm/mdns-browser/issues/3109)) ([c6a4746](https://github.com/hrzlgnm/mdns-browser/commit/c6a4746b3ca5e20d5ff890cc2f85090d897358a8))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 970a96e ([#3121](https://github.com/hrzlgnm/mdns-browser/issues/3121)) ([96dc099](https://github.com/hrzlgnm/mdns-browser/commit/96dc0991fc5e8ba3f676b1852602cc926fd91d7e))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 9b1f812 ([#3100](https://github.com/hrzlgnm/mdns-browser/issues/3100)) ([f40fbb3](https://github.com/hrzlgnm/mdns-browser/commit/f40fbb3d596a48372fb66c1f4efba13deffe46a8))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 1f00806 ([#3126](https://github.com/hrzlgnm/mdns-browser/issues/3126)) ([8b9bc0b](https://github.com/hrzlgnm/mdns-browser/commit/8b9bc0b50f9d5041c34eee06c1d838a17f81166a))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 78ef23c ([#3123](https://github.com/hrzlgnm/mdns-browser/issues/3123)) ([92b65b7](https://github.com/hrzlgnm/mdns-browser/commit/92b65b7b1eb504f8f6f42febd978f7a06671e29d))
* update pnpm to v12.22.0 ([#3099](https://github.com/hrzlgnm/mdns-browser/issues/3099)) ([4bde833](https://github.com/hrzlgnm/mdns-browser/commit/4bde8337e01cf6e8f5f4b782aa4593a06fe1b3bf))
* update pnpm to v12.23.0 ([#3104](https://github.com/hrzlgnm/mdns-browser/issues/3104)) ([ae238d1](https://github.com/hrzlgnm/mdns-browser/commit/ae238d1ffc3b11a6e526e7ec25b20abf87da357a))
* update pnpm to v12.24.0 ([#3120](https://github.com/hrzlgnm/mdns-browser/issues/3120)) ([8e7c6b9](https://github.com/hrzlgnm/mdns-browser/commit/8e7c6b9c6d597d2d7d1fa016b9794e83f3f2f2a4))
* update pnpm to v12.25.1 ([#3124](https://github.com/hrzlgnm/mdns-browser/issues/3124)) ([34b4ef1](https://github.com/hrzlgnm/mdns-browser/commit/34b4ef1b064466e4ca5422adfae0d770874e38ed))
* update rust crate clap to v4.6.10 ([#3102](https://github.com/hrzlgnm/mdns-browser/issues/3102)) ([072c8db](https://github.com/hrzlgnm/mdns-browser/commit/072c8dbd1b8050161a429f204c58f37c7af83ad6))
* update rust crate clap to v4.6.9 ([#3085](https://github.com/hrzlgnm/mdns-browser/issues/3085)) ([046091c](https://github.com/hrzlgnm/mdns-browser/commit/046091c7afd81245b6b1d467db89b5e97e1ffedc))
* update tauri-plugin-android-update to 0.4 ([#3128](https://github.com/hrzlgnm/mdns-browser/issues/3128)) ([02651ed](https://github.com/hrzlgnm/mdns-browser/commit/02651ed2c5dd4af3d62499736a773afde58690bf))
* update tauri-plugin-mdns to v0.5.1 ([#3127](https://github.com/hrzlgnm/mdns-browser/issues/3127)) ([fae4cc2](https://github.com/hrzlgnm/mdns-browser/commit/fae4cc2c7213fe84f5c7ea5cdbf899149a886dd6))
* update ubuntu:latest docker digest to 2431ef4 ([#3122](https://github.com/hrzlgnm/mdns-browser/issues/3122)) ([e626106](https://github.com/hrzlgnm/mdns-browser/commit/e62610609dcb500b4481cb961f56ba9233776fa7))
* update ubuntu:latest docker digest to a8417de ([#3125](https://github.com/hrzlgnm/mdns-browser/issues/3125)) ([d989fc2](https://github.com/hrzlgnm/mdns-browser/commit/d989fc2ef5655815f7339d0bdad4ace7ac60a08e))


### Miscellaneous Chores

* cache Gradle dependencies in Android builds ([#3082](https://github.com/hrzlgnm/mdns-browser/issues/3082)) ([36be233](https://github.com/hrzlgnm/mdns-browser/commit/36be233bef4e65c3265f35fbe9095c902f90d693))


### Continuous Integration

* skip desktop and android builds on pull requests ([#3132](https://github.com/hrzlgnm/mdns-browser/issues/3132)) ([2f60850](https://github.com/hrzlgnm/mdns-browser/commit/2f608507db02744b97405f62c28e5afd3436a2f1))

## [2.10.0](https://github.com/hrzlgnm/mdns-browser/compare/v2.9.13...v2.10.0) (2026-11-19)


### Features

* diagnostics view surfaces daemon status and gates browsing ([#3079](https://github.com/hrzlgnm/mdns-browser/issues/3079)) ([147f346](https://github.com/hrzlgnm/mdns-browser/commit/147f346308c07508263842f05243f62f680cf494))


### Dependencies

* lock file maintenance ([#3081](https://github.com/hrzlgnm/mdns-browser/issues/3081)) ([ba757a8](https://github.com/hrzlgnm/mdns-browser/commit/ba757a85134d71df1b11ad8928cbe88737d7122c))
* update dependency typescript-eslint to v8.73.0 ([#3080](https://github.com/hrzlgnm/mdns-browser/issues/3080)) ([0d46539](https://github.com/hrzlgnm/mdns-browser/commit/0d465391f980824723de68c59b8ba5d356110a09))
* update hrzlgnm/actions action to v2.15.0 ([#3075](https://github.com/hrzlgnm/mdns-browser/issues/3075)) ([2242f9d](https://github.com/hrzlgnm/mdns-browser/commit/2242f9ded0a48dbd91049af79ead11e8555803b5))
* update tauri monorepo ([#3071](https://github.com/hrzlgnm/mdns-browser/issues/3071)) ([fe1a40c](https://github.com/hrzlgnm/mdns-browser/commit/fe1a40cea89434ec9ef4eb380c5676393f7c8cbc))


### Documentation

* agents always work in a separate worktree ([#3078](https://github.com/hrzlgnm/mdns-browser/issues/3078)) ([e6b182f](https://github.com/hrzlgnm/mdns-browser/commit/e6b182f4a9c41f4321608cf1624ce6eb9581dfac))


### Miscellaneous Chores

* add missing SPDX license headers ([#3072](https://github.com/hrzlgnm/mdns-browser/issues/3072)) ([7b5a81c](https://github.com/hrzlgnm/mdns-browser/commit/7b5a81c3ae82df038386dd12de7ae159eb499100))
* configure Matt Pocock agent skills ([#3076](https://github.com/hrzlgnm/mdns-browser/issues/3076)) ([a4684c5](https://github.com/hrzlgnm/mdns-browser/commit/a4684c58c07dbc004afdebb5e58190fc4f9b4a6e))


### Continuous Integration

* check SPDX headers with the shared reusable workflow ([#3074](https://github.com/hrzlgnm/mdns-browser/issues/3074)) ([54b1aae](https://github.com/hrzlgnm/mdns-browser/commit/54b1aaeabff42230253bee65dcff1f28bf215c98))

## [2.9.13](https://github.com/hrzlgnm/mdns-browser/compare/v2.9.11...v2.9.13) (2026-11-18)


### Bug Fixes

* **ci:** find macOS dSYMs under Cargo 1.100's build-dir layout ([#3064](https://github.com/hrzlgnm/mdns-browser/issues/3064)) ([79a3e4d](https://github.com/hrzlgnm/mdns-browser/commit/79a3e4da23137f79a71643c94e6b144c1bacdb88))


### Dependencies

* lock file maintenance ([#3055](https://github.com/hrzlgnm/mdns-browser/issues/3055)) ([1e157c6](https://github.com/hrzlgnm/mdns-browser/commit/1e157c6617d123fced2c853450ee525ec3cef809))
* lock file maintenance ([#3063](https://github.com/hrzlgnm/mdns-browser/issues/3063)) ([c96490b](https://github.com/hrzlgnm/mdns-browser/commit/c96490b8a052f39ae0bd63dca0a260dcfed3546b))
* lock file maintenance ([#3067](https://github.com/hrzlgnm/mdns-browser/issues/3067)) ([ad1dcb8](https://github.com/hrzlgnm/mdns-browser/commit/ad1dcb8f561583f873e969ea3cd400b490fd55a9))
* lock file maintenance ([#3070](https://github.com/hrzlgnm/mdns-browser/issues/3070)) ([db6f39e](https://github.com/hrzlgnm/mdns-browser/commit/db6f39e90cbe2bb410e39958610a2f1b88182a60))
* update actions/setup-java digest to d1374f8 ([#3047](https://github.com/hrzlgnm/mdns-browser/issues/3047)) ([62cda2c](https://github.com/hrzlgnm/mdns-browser/commit/62cda2c0764050678c25306d43d3707793290742))
* update dependency @sveltejs/kit to v3.2.0 ([#3045](https://github.com/hrzlgnm/mdns-browser/issues/3045)) ([5f52d05](https://github.com/hrzlgnm/mdns-browser/commit/5f52d057ebf027a510cd439b3869a4fc3afa7447))
* update dependency cargo-nextest to v0.9.152 ([#3046](https://github.com/hrzlgnm/mdns-browser/issues/3046)) ([fc991aa](https://github.com/hrzlgnm/mdns-browser/commit/fc991aae36ad610f3ba38cbcb692b0ee27c34b8c))
* update dependency eslint to v10.15.0 ([#3060](https://github.com/hrzlgnm/mdns-browser/issues/3060)) ([3e94bc7](https://github.com/hrzlgnm/mdns-browser/commit/3e94bc780db9d7e5bc2433eba553ffb90e5dafc8))
* update dependency prettier to v3.10.0 ([#3049](https://github.com/hrzlgnm/mdns-browser/issues/3049)) ([411bccf](https://github.com/hrzlgnm/mdns-browser/commit/411bccf5988dc3387cce0b94597f417ad42e8ad8))
* update dependency prettier to v3.10.1 ([#3054](https://github.com/hrzlgnm/mdns-browser/issues/3054)) ([10f11d5](https://github.com/hrzlgnm/mdns-browser/commit/10f11d542ba499b8ce0c435130ddfebc494a3dc2))
* update dependency typescript-eslint to v8.72.2 ([#3042](https://github.com/hrzlgnm/mdns-browser/issues/3042)) ([8ca42ec](https://github.com/hrzlgnm/mdns-browser/commit/8ca42ec55c1520908308289c5f1e477216268f6f))
* update dependency vite to v8.3.7 ([#3043](https://github.com/hrzlgnm/mdns-browser/issues/3043)) ([a8033d5](https://github.com/hrzlgnm/mdns-browser/commit/a8033d59be269ede04a098c299a5f97073a45362))
* update dependency vite to v8.3.8 ([#3048](https://github.com/hrzlgnm/mdns-browser/issues/3048)) ([f8acffc](https://github.com/hrzlgnm/mdns-browser/commit/f8acffc947b5874f3729afced1a3671059e5d8d2))
* update dtolnay/rust-toolchain digest to 3900882 ([#3051](https://github.com/hrzlgnm/mdns-browser/issues/3051)) ([a9e1f4c](https://github.com/hrzlgnm/mdns-browser/commit/a9e1f4c3d1a8f6e1ed254b06a8737c218b022f77))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 09fea71 ([#3052](https://github.com/hrzlgnm/mdns-browser/issues/3052)) ([e89dc63](https://github.com/hrzlgnm/mdns-browser/commit/e89dc639b26f67168b62775bdf4d60661fbce435))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 76b9c28 ([#3057](https://github.com/hrzlgnm/mdns-browser/issues/3057)) ([c5aa35a](https://github.com/hrzlgnm/mdns-browser/commit/c5aa35a5860d3fca1678bd2837447d852cc09a4f))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 7d66ec6 ([#3053](https://github.com/hrzlgnm/mdns-browser/issues/3053)) ([e5322f0](https://github.com/hrzlgnm/mdns-browser/commit/e5322f001f58c3874e746de6b5e97502e6c00399))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to e3b1c3a ([#3041](https://github.com/hrzlgnm/mdns-browser/issues/3041)) ([5dddc91](https://github.com/hrzlgnm/mdns-browser/commit/5dddc912f564fca59bec17dd419a8908e8330c48))
* update pnpm to v12.20.0 ([#3050](https://github.com/hrzlgnm/mdns-browser/issues/3050)) ([c8e784d](https://github.com/hrzlgnm/mdns-browser/commit/c8e784dfac73a4e4c9b982c8a596d331a8b9a887))
* update pnpm to v12.21.0 ([#3061](https://github.com/hrzlgnm/mdns-browser/issues/3061)) ([6d68206](https://github.com/hrzlgnm/mdns-browser/commit/6d68206227b217bd08225586a44aa865fc565c29))
* update pnpm/setup action to v3.2.0 ([#3044](https://github.com/hrzlgnm/mdns-browser/issues/3044)) ([cc32786](https://github.com/hrzlgnm/mdns-browser/commit/cc32786e878f1192277bd107bf0d735eb5073825))
* update rust crate clap to v4.6.8 ([#3059](https://github.com/hrzlgnm/mdns-browser/issues/3059)) ([e37e22f](https://github.com/hrzlgnm/mdns-browser/commit/e37e22fcc136bd6fb9af056ef341e20e0bbff182))
* update tauri monorepo ([#3058](https://github.com/hrzlgnm/mdns-browser/issues/3058)) ([874edaa](https://github.com/hrzlgnm/mdns-browser/commit/874edaa68481f747087e1c8a23316b2adf339dd4))
* update tauri-plugin-mdns to 0.5 ([#3062](https://github.com/hrzlgnm/mdns-browser/issues/3062)) ([a135cb2](https://github.com/hrzlgnm/mdns-browser/commit/a135cb273ff376c7150787ff18ebda0e8a90e3ba))
* update ubuntu:latest docker digest to 065aa86 ([#3039](https://github.com/hrzlgnm/mdns-browser/issues/3039)) ([057136b](https://github.com/hrzlgnm/mdns-browser/commit/057136bdcc890800e3b72ca98e29d70f79bf5adc))
* update ubuntu:latest docker digest to d66b366 ([#3056](https://github.com/hrzlgnm/mdns-browser/issues/3056)) ([779b9e7](https://github.com/hrzlgnm/mdns-browser/commit/779b9e70b7dec2cb7011ad565eb031d24b3723cc))


### Documentation

* **agents:** limit Markdown-only commits to text checks ([#3069](https://github.com/hrzlgnm/mdns-browser/issues/3069)) ([60c0ac3](https://github.com/hrzlgnm/mdns-browser/commit/60c0ac312dd0637486e905cc046c3d4c1f18b74d))
* **agents:** name the committing tool in AI attribution trailers ([#3068](https://github.com/hrzlgnm/mdns-browser/issues/3068)) ([9997139](https://github.com/hrzlgnm/mdns-browser/commit/999713903e93b2732909046b2381cf8885cdb43c))


### Miscellaneous Chores

* **main:** release 2.9.12 ([#3040](https://github.com/hrzlgnm/mdns-browser/issues/3040)) ([7c3e084](https://github.com/hrzlgnm/mdns-browser/commit/7c3e084f7e747e8bc5ee4d7006ba366d3aef9677))
* **release:** skip 2.9.12 and target 2.9.13 ([#3066](https://github.com/hrzlgnm/mdns-browser/issues/3066)) ([385378d](https://github.com/hrzlgnm/mdns-browser/commit/385378d2a5d58d27a8d6fe4c48e1cddb7c9fb6f5))

## [2.9.11](https://github.com/hrzlgnm/mdns-browser/compare/v2.9.10...v2.9.11) (2026-11-10)


### Dependencies

* lock file maintenance ([#3031](https://github.com/hrzlgnm/mdns-browser/issues/3031)) ([c940f1d](https://github.com/hrzlgnm/mdns-browser/commit/c940f1daf33ee177a1688f5ac351417ad9d81cab))
* lock file maintenance ([#3038](https://github.com/hrzlgnm/mdns-browser/issues/3038)) ([51d2bd0](https://github.com/hrzlgnm/mdns-browser/commit/51d2bd0c0a0fc39e1295f06438f82bd837e9e0e9))
* update archlinux:base-devel docker digest to 2de8010 ([#3023](https://github.com/hrzlgnm/mdns-browser/issues/3023)) ([f2625f8](https://github.com/hrzlgnm/mdns-browser/commit/f2625f898a458569caf297e0d8bb27ff80f6610c))
* update archlinux:base-devel docker digest to 767de6e ([#3015](https://github.com/hrzlgnm/mdns-browser/issues/3015)) ([7d30d77](https://github.com/hrzlgnm/mdns-browser/commit/7d30d77e59547597342a1605a46c6faccbba6563))
* update archlinux:base-devel docker digest to fa2d4ce ([#3032](https://github.com/hrzlgnm/mdns-browser/issues/3032)) ([315b92d](https://github.com/hrzlgnm/mdns-browser/commit/315b92dc3df61efa1ddca06c03a87b16e1963231))
* update dependency eslint-plugin-svelte to v3.24.0 ([#3028](https://github.com/hrzlgnm/mdns-browser/issues/3028)) ([1597a66](https://github.com/hrzlgnm/mdns-browser/commit/1597a662b928323a834af80341709d2724402ff2))
* update dependency eslint-plugin-svelte to v3.24.1 ([#3034](https://github.com/hrzlgnm/mdns-browser/issues/3034)) ([14af1b7](https://github.com/hrzlgnm/mdns-browser/commit/14af1b769e7dd074234ebb4f8996f2d15fbd57d3))
* update dependency vite to v8.3.6 ([#3030](https://github.com/hrzlgnm/mdns-browser/issues/3030)) ([bd70402](https://github.com/hrzlgnm/mdns-browser/commit/bd70402029ba19e96559b8358be414726ecc3027))
* update dependency vitest to v5.1.0 ([#3018](https://github.com/hrzlgnm/mdns-browser/issues/3018)) ([e457ea4](https://github.com/hrzlgnm/mdns-browser/commit/e457ea4850a894d3c47878a9265d951acae958ae))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 217d4f2 ([#3024](https://github.com/hrzlgnm/mdns-browser/issues/3024)) ([7a3b0e6](https://github.com/hrzlgnm/mdns-browser/commit/7a3b0e6e76166e7731966c136c98a0cd62d30842))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 3c41a3d ([#3025](https://github.com/hrzlgnm/mdns-browser/issues/3025)) ([d938c62](https://github.com/hrzlgnm/mdns-browser/commit/d938c62f9694b17f58f58ef79997ba44f7263313))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 50be1cc ([#3017](https://github.com/hrzlgnm/mdns-browser/issues/3017)) ([ea8d62b](https://github.com/hrzlgnm/mdns-browser/commit/ea8d62b6138ac091ba581ee5fe8fc82eb0f35265))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 6db50c1 ([#3033](https://github.com/hrzlgnm/mdns-browser/issues/3033)) ([75b3a5e](https://github.com/hrzlgnm/mdns-browser/commit/75b3a5e4bb919f60d6947d635add76ba20ee9c7e))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to cac9a2d ([#3022](https://github.com/hrzlgnm/mdns-browser/issues/3022)) ([8b5507c](https://github.com/hrzlgnm/mdns-browser/commit/8b5507c390f65123340d5f586800ef0c076224c6))
* update mikepenz/action-junit-report digest to a16be3a ([#3027](https://github.com/hrzlgnm/mdns-browser/issues/3027)) ([c294da9](https://github.com/hrzlgnm/mdns-browser/commit/c294da95b022c61b5a43a846fe6eb7aca98f339e))
* update pnpm to v12.17.0 ([#3026](https://github.com/hrzlgnm/mdns-browser/issues/3026)) ([1b53877](https://github.com/hrzlgnm/mdns-browser/commit/1b5387767bbd727fd03f87384eea3d6f3ef73eb9))
* update pnpm to v12.18.0 ([#3029](https://github.com/hrzlgnm/mdns-browser/issues/3029)) ([352b71a](https://github.com/hrzlgnm/mdns-browser/commit/352b71afd8db94ed83a8897fe0e6839bbd98b221))
* update tauri monorepo ([#3035](https://github.com/hrzlgnm/mdns-browser/issues/3035)) ([07731a5](https://github.com/hrzlgnm/mdns-browser/commit/07731a55655a8d964fe946f3e305cd303e35afb5))
* update tauri-plugin-android-update to v0.3.7 ([#3036](https://github.com/hrzlgnm/mdns-browser/issues/3036)) ([db6ad68](https://github.com/hrzlgnm/mdns-browser/commit/db6ad689feeb4f98abc6f295f5da3a992310bdd7))
* update tauri-plugin-mdns to v0.4.8 ([#3037](https://github.com/hrzlgnm/mdns-browser/issues/3037)) ([8ecf1af](https://github.com/hrzlgnm/mdns-browser/commit/8ecf1aff309194ef1f196576eea81c890b9fc52d))


### Miscellaneous Chores

* drop unused packages from arch builder image ([#3021](https://github.com/hrzlgnm/mdns-browser/issues/3021)) ([645cdb0](https://github.com/hrzlgnm/mdns-browser/commit/645cdb0a163ab08e61010f9af2203b59ae344f51))
* drop unused packages from ubuntu builder image ([#3020](https://github.com/hrzlgnm/mdns-browser/issues/3020)) ([feba15a](https://github.com/hrzlgnm/mdns-browser/commit/feba15a7a1287676338b1ac4c5180482225e653f))

## [2.9.10](https://github.com/hrzlgnm/mdns-browser/compare/v2.9.9...v2.9.10) (2026-11-04)


### Bug Fixes

* elide long hostnames in resolved service cards ([#3012](https://github.com/hrzlgnm/mdns-browser/issues/3012)) ([946707b](https://github.com/hrzlgnm/mdns-browser/commit/946707bb544dcfda382a8d8de925233812e41dbc))


### Dependencies

* lock file maintenance ([#3014](https://github.com/hrzlgnm/mdns-browser/issues/3014)) ([22a13d6](https://github.com/hrzlgnm/mdns-browser/commit/22a13d6c5927f365c0761f62a4f630f316e2b5a3))
* update dependency cargo-nextest to v0.9.151 ([#3006](https://github.com/hrzlgnm/mdns-browser/issues/3006)) ([3814d39](https://github.com/hrzlgnm/mdns-browser/commit/3814d39d442b835025445e3667a222376e3e1039))
* update dependency eslint to v10.14.0 ([#3004](https://github.com/hrzlgnm/mdns-browser/issues/3004)) ([de6bd90](https://github.com/hrzlgnm/mdns-browser/commit/de6bd90e1cc735596bf0f3348491a592a11d1dea))
* update dependency globals to v17.14.0 ([#3010](https://github.com/hrzlgnm/mdns-browser/issues/3010)) ([d2e2dc1](https://github.com/hrzlgnm/mdns-browser/commit/d2e2dc175139f931b1bdd43e885c1a473825096c))
* update dependency komac to v2.17.2 ([#3009](https://github.com/hrzlgnm/mdns-browser/issues/3009)) ([741ea66](https://github.com/hrzlgnm/mdns-browser/commit/741ea66e61824d3e115109fe4934395466c238d1))
* update dependency svelte-check to v4.7.8 ([#3013](https://github.com/hrzlgnm/mdns-browser/issues/3013)) ([7849229](https://github.com/hrzlgnm/mdns-browser/commit/78492299c97194b52195b427b2cc33f0219b90ef))
* update hrzlgnm/actions action to v2.14.13 ([#3008](https://github.com/hrzlgnm/mdns-browser/issues/3008)) ([9a99611](https://github.com/hrzlgnm/mdns-browser/commit/9a99611e20a18c00431b62d120e40b847c447f3e))
* update mikepenz/action-junit-report digest to 4a26df3 ([#3007](https://github.com/hrzlgnm/mdns-browser/issues/3007)) ([90c176a](https://github.com/hrzlgnm/mdns-browser/commit/90c176adf30c230a9e5947302a67571ee4d1b088))

## [2.9.9](https://github.com/hrzlgnm/mdns-browser/compare/v2.9.8...v2.9.9) (2026-11-02)


### Dependencies

* lock file maintenance ([#3001](https://github.com/hrzlgnm/mdns-browser/issues/3001)) ([ec74127](https://github.com/hrzlgnm/mdns-browser/commit/ec74127a7a9dd102181b2f5766e632334edacab7))
* lock file maintenance ([#3003](https://github.com/hrzlgnm/mdns-browser/issues/3003)) ([0415c1d](https://github.com/hrzlgnm/mdns-browser/commit/0415c1d14417fdfa86f1a4fa89011454fc2e5519))
* update dependency @sveltejs/adapter-static to v4.0.1 ([#2998](https://github.com/hrzlgnm/mdns-browser/issues/2998)) ([543276b](https://github.com/hrzlgnm/mdns-browser/commit/543276be902686e517d36b972eaf2ab478a86c08))
* update dependency @sveltejs/kit to v3.1.1 ([#2999](https://github.com/hrzlgnm/mdns-browser/issues/2999)) ([2c8fc29](https://github.com/hrzlgnm/mdns-browser/commit/2c8fc29a8d568cff78dc935733493f350a0246d1))
* update tauri-plugin-mdns to v0.4.6 ([#3002](https://github.com/hrzlgnm/mdns-browser/issues/3002)) ([edc16ec](https://github.com/hrzlgnm/mdns-browser/commit/edc16ece514fec3583964e154d3d89a6d0890f7f))

## [2.9.8](https://github.com/hrzlgnm/mdns-browser/compare/v2.9.7...v2.9.8) (2026-11-01)


### Bug Fixes

* guard update install button against double-press on desktop ([#2996](https://github.com/hrzlgnm/mdns-browser/issues/2996)) ([02f7139](https://github.com/hrzlgnm/mdns-browser/commit/02f7139e20e104bd4f3ae3f9b8af50fc1d3b309a))
* **release:** drop stale publish-prerelease-on-failure comment ([#2986](https://github.com/hrzlgnm/mdns-browser/issues/2986)) ([f2a18e5](https://github.com/hrzlgnm/mdns-browser/commit/f2a18e59f75b8be6c8ac5d4846b88df528112956))


### Dependencies

* lock file maintenance ([#2997](https://github.com/hrzlgnm/mdns-browser/issues/2997)) ([12b8a56](https://github.com/hrzlgnm/mdns-browser/commit/12b8a5685ee5e2ff6982e3e6520993133ed7f373))
* update dependency @types/node to v26.6.6 ([#2995](https://github.com/hrzlgnm/mdns-browser/issues/2995)) ([ce3d987](https://github.com/hrzlgnm/mdns-browser/commit/ce3d987efc586a80efdd072d7e964801ecb0c853))
* update dependency svelte to v5.57.3 ([#2989](https://github.com/hrzlgnm/mdns-browser/issues/2989)) ([4090093](https://github.com/hrzlgnm/mdns-browser/commit/4090093145c9bef65a760ff4a3dc42034531bdce))
* update dependency typescript-eslint to v8.72.1 ([#2990](https://github.com/hrzlgnm/mdns-browser/issues/2990)) ([df8047a](https://github.com/hrzlgnm/mdns-browser/commit/df8047a567b4c35888f5fb454084d827f367cc72))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 2f4fd30 ([#2988](https://github.com/hrzlgnm/mdns-browser/issues/2988)) ([4644db3](https://github.com/hrzlgnm/mdns-browser/commit/4644db3e3c72f3decf6b327f270b9cba408e8e07))
* update mikepenz/action-junit-report digest to 8a133bf ([#2994](https://github.com/hrzlgnm/mdns-browser/issues/2994)) ([e532cc2](https://github.com/hrzlgnm/mdns-browser/commit/e532cc25375676cfd5b52810c1bce44e70256178))
* update pnpm to v12.16.0 ([#2991](https://github.com/hrzlgnm/mdns-browser/issues/2991)) ([f6bd2b7](https://github.com/hrzlgnm/mdns-browser/commit/f6bd2b70724073ba5e19dc259e720be1f36cffa2))
* update pnpm to v12.16.1 ([#2992](https://github.com/hrzlgnm/mdns-browser/issues/2992)) ([43310b9](https://github.com/hrzlgnm/mdns-browser/commit/43310b9ba211bb89510d148b30b850a786cd7ba6))
* update rust crate log to v0.4.35 ([#2993](https://github.com/hrzlgnm/mdns-browser/issues/2993)) ([5c11fa5](https://github.com/hrzlgnm/mdns-browser/commit/5c11fa523f70f2588a07fe3aa1076f9af6738d40))
* update ubuntu:latest docker digest to 6a06111 ([#2987](https://github.com/hrzlgnm/mdns-browser/issues/2987)) ([81912dc](https://github.com/hrzlgnm/mdns-browser/commit/81912dce913d1ffe55427ebb88412d17e25dd800))


### Documentation

* how to rebuild or skip a failed release ([#2984](https://github.com/hrzlgnm/mdns-browser/issues/2984)) ([991dab3](https://github.com/hrzlgnm/mdns-browser/commit/991dab317a842953fe53b6d4edaf31f5c18546e9))

## [2.9.7](https://github.com/hrzlgnm/mdns-browser/compare/v2.9.5...v2.9.7) (2026-10-28)


### Bug Fixes

* **ci:** install pnpm and Node via pnpm/setup for Node 26 ([#2973](https://github.com/hrzlgnm/mdns-browser/issues/2973)) ([476cb48](https://github.com/hrzlgnm/mdns-browser/commit/476cb484db5c76726f621b1155f0f1fc1e8dff3f))
* **release:** don't publish release on failure to allow rebuilds ([#2976](https://github.com/hrzlgnm/mdns-browser/issues/2976)) ([2958eb6](https://github.com/hrzlgnm/mdns-browser/commit/2958eb6c951db7f5d97dd13dee99d88cfd9d5b8c))


### Dependencies

* lock file maintenance ([#2961](https://github.com/hrzlgnm/mdns-browser/issues/2961)) ([f067c9f](https://github.com/hrzlgnm/mdns-browser/commit/f067c9f508a80d4ede4bbefd960bf9e9e0bbaef9))
* lock file maintenance ([#2972](https://github.com/hrzlgnm/mdns-browser/issues/2972)) ([b8562b8](https://github.com/hrzlgnm/mdns-browser/commit/b8562b85b07a21240b2f4e25ecb7516c9a22bed0))
* update archlinux:base-devel docker digest to 624bdc7 ([#2966](https://github.com/hrzlgnm/mdns-browser/issues/2966)) ([dc63a0a](https://github.com/hrzlgnm/mdns-browser/commit/dc63a0adeca23d89548afad8a6b157eabf18acc0))
* update dependency cargo-nextest to v0.9.150 ([#2963](https://github.com/hrzlgnm/mdns-browser/issues/2963)) ([e4590d2](https://github.com/hrzlgnm/mdns-browser/commit/e4590d22246ef5e28c8289705b0217cae705caf9))
* update dependency node to v26 ([#2971](https://github.com/hrzlgnm/mdns-browser/issues/2971)) ([65ca507](https://github.com/hrzlgnm/mdns-browser/commit/65ca507f9c4792c5d4d67b6356d09392f68da432))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 60da229 ([#2967](https://github.com/hrzlgnm/mdns-browser/issues/2967)) ([1640d7f](https://github.com/hrzlgnm/mdns-browser/commit/1640d7f9f87c9b7ba505030a640294dbe1317659))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 8649e37 ([#2965](https://github.com/hrzlgnm/mdns-browser/issues/2965)) ([c0275ec](https://github.com/hrzlgnm/mdns-browser/commit/c0275ecb3934b51f9c9a5305f500129808f403cc))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 90210c4 ([#2969](https://github.com/hrzlgnm/mdns-browser/issues/2969)) ([c9a1166](https://github.com/hrzlgnm/mdns-browser/commit/c9a11664b979028ffa504c3b7cc51e8be58e61e2))
* update tauri monorepo to v2.14.1 ([#2970](https://github.com/hrzlgnm/mdns-browser/issues/2970)) ([3381e20](https://github.com/hrzlgnm/mdns-browser/commit/3381e20c269ccdcd22a0c5e3cd4c91ea56fa3759))
* update ubuntu:latest docker digest to 0e73b71 ([#2968](https://github.com/hrzlgnm/mdns-browser/issues/2968)) ([c93557f](https://github.com/hrzlgnm/mdns-browser/commit/c93557f34081b9e3dc5a012cd9156e7063c77023))
* update ubuntu:latest docker digest to 19fcd1b ([#2964](https://github.com/hrzlgnm/mdns-browser/issues/2964)) ([ca31486](https://github.com/hrzlgnm/mdns-browser/commit/ca31486b6b76398cab549c3976e6e1a01b8ae9a3))


### Miscellaneous Chores

* **main:** release 2.9.6 ([#2962](https://github.com/hrzlgnm/mdns-browser/issues/2962)) ([451cd20](https://github.com/hrzlgnm/mdns-browser/commit/451cd20a006109a8431cc854fb128055511ec704))
* **main:** release 2.9.6 ([#2979](https://github.com/hrzlgnm/mdns-browser/issues/2979)) ([e8926a8](https://github.com/hrzlgnm/mdns-browser/commit/e8926a89e16d81d84abe071e0c804746e314677f))
* **release:** rollback release manifest to 2.9.5 ([#2978](https://github.com/hrzlgnm/mdns-browser/issues/2978)) ([fd17c12](https://github.com/hrzlgnm/mdns-browser/commit/fd17c124ae42d7933e6bcd611d64e6981de8a1f3))
* **release:** skip failed 2.9.6 release ([#2981](https://github.com/hrzlgnm/mdns-browser/issues/2981)) ([b5f2b27](https://github.com/hrzlgnm/mdns-browser/commit/b5f2b27a6170759549d992dd6773f6cd526d984c))
* **release:** target 2.9.7 for next release ([#2983](https://github.com/hrzlgnm/mdns-browser/issues/2983)) ([2b5ec25](https://github.com/hrzlgnm/mdns-browser/commit/2b5ec254aace61d70eb003d071b8f66d92338c4e))

## [2.9.5](https://github.com/hrzlgnm/mdns-browser/compare/v2.9.4...v2.9.5) (2026-10-24)


### Bug Fixes

* drop redundant renovate managers behind built-in extraction ([#2956](https://github.com/hrzlgnm/mdns-browser/issues/2956)) ([6bd8b9a](https://github.com/hrzlgnm/mdns-browser/commit/6bd8b9ab79e44d2770f4d0e335b8b568f3288675))


### Dependencies

* lock file maintenance ([#2960](https://github.com/hrzlgnm/mdns-browser/issues/2960)) ([03ce225](https://github.com/hrzlgnm/mdns-browser/commit/03ce225ebaee5aeb93975aab7c91837397de3659))
* update archlinux:base-devel docker digest to 3cbf69d ([#2946](https://github.com/hrzlgnm/mdns-browser/issues/2946)) ([eb9e33b](https://github.com/hrzlgnm/mdns-browser/commit/eb9e33bcb862d892fbf6b692073f559f68177317))
* update dependency mozilla/sccache to v0.19.0 ([#2954](https://github.com/hrzlgnm/mdns-browser/issues/2954)) ([b33f061](https://github.com/hrzlgnm/mdns-browser/commit/b33f061c0e44ea542e57a6770130b096553f6b02))
* update dependency tauri-plugin-android-update-api to v0.3.6 ([#2958](https://github.com/hrzlgnm/mdns-browser/issues/2958)) ([7447caf](https://github.com/hrzlgnm/mdns-browser/commit/7447caf3c6bd39a0143fe444361ee5a91f6194a2))
* update dependency typescript-eslint to v8.72.0 ([#2949](https://github.com/hrzlgnm/mdns-browser/issues/2949)) ([b1649a5](https://github.com/hrzlgnm/mdns-browser/commit/b1649a56270582d504b35ab696517cf68fc6c703))
* update dependency vite to v8.3.5 ([#2953](https://github.com/hrzlgnm/mdns-browser/issues/2953)) ([802ec8e](https://github.com/hrzlgnm/mdns-browser/commit/802ec8e9a655d42f5a0692fbb5bd0c57f7eed9bb))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 317b461 ([#2947](https://github.com/hrzlgnm/mdns-browser/issues/2947)) ([d2bc7e9](https://github.com/hrzlgnm/mdns-browser/commit/d2bc7e98cb1d3656d57e3b4d52f525b78bbd433d))
* update hrzlgnm/actions action to v2.14.12 ([#2944](https://github.com/hrzlgnm/mdns-browser/issues/2944)) ([61d3d9a](https://github.com/hrzlgnm/mdns-browser/commit/61d3d9a9640df0d85e2dd2e286f6b35b29155361))
* update pnpm to v12.15.0 ([#2957](https://github.com/hrzlgnm/mdns-browser/issues/2957)) ([90cc9dd](https://github.com/hrzlgnm/mdns-browser/commit/90cc9dd01d83cc6099b3ceaa1eaf741b4cb5b257))
* update rust crate tauri-plugin-android-update to v0.3.6 ([#2959](https://github.com/hrzlgnm/mdns-browser/issues/2959)) ([c0ca912](https://github.com/hrzlgnm/mdns-browser/commit/c0ca9123c29d47f8aacb7986b014b357a4f13872))
* update rust crate tokio to v1.54.1 ([#2945](https://github.com/hrzlgnm/mdns-browser/issues/2945)) ([deac421](https://github.com/hrzlgnm/mdns-browser/commit/deac421225498ac753ef93bf52c378f518df71a6))
* update tauri monorepo ([#2942](https://github.com/hrzlgnm/mdns-browser/issues/2942)) ([ae86218](https://github.com/hrzlgnm/mdns-browser/commit/ae862181d8075cc067aec74f9d032b6d4544c45f))


### Miscellaneous Chores

* **ci:** only cancel in-progress runs off main ([#2950](https://github.com/hrzlgnm/mdns-browser/issues/2950)) ([f862a55](https://github.com/hrzlgnm/mdns-browser/commit/f862a55061c275383cc89befe655802e02309793))
* **ci:** remove PR labeler ([#2951](https://github.com/hrzlgnm/mdns-browser/issues/2951)) ([16119ef](https://github.com/hrzlgnm/mdns-browser/commit/16119ef70054cf7532d1dc71846b50fa4e3e9ee5))
* fix misleading re-run note in lockfile-fresh error ([#2952](https://github.com/hrzlgnm/mdns-browser/issues/2952)) ([c98ebe5](https://github.com/hrzlgnm/mdns-browser/commit/c98ebe5142e8bad8072f1a400c2170bf36ffded5))

## [2.9.4](https://github.com/hrzlgnm/mdns-browser/compare/v2.9.3...v2.9.4) (2026-10-21)


### Dependencies

* lock file maintenance ([#2935](https://github.com/hrzlgnm/mdns-browser/issues/2935)) ([88f0517](https://github.com/hrzlgnm/mdns-browser/commit/88f051722f7dad9684fced63978ad51831444abe))
* lock file maintenance ([#2941](https://github.com/hrzlgnm/mdns-browser/issues/2941)) ([9144feb](https://github.com/hrzlgnm/mdns-browser/commit/9144feb4e5cb932f3048262dec9949640c306804))
* update archlinux:base-devel docker digest to 0ccc8b2 ([#2933](https://github.com/hrzlgnm/mdns-browser/issues/2933)) ([15c73f6](https://github.com/hrzlgnm/mdns-browser/commit/15c73f69516c3de818d326f8fceb315982f051d2))
* update dependency cargo-nextest to v0.9.149 ([#2939](https://github.com/hrzlgnm/mdns-browser/issues/2939)) ([e1b5339](https://github.com/hrzlgnm/mdns-browser/commit/e1b5339c5d5129d51526d38bd1cb480c87fcbc15))
* update dependency eslint to v10.13.0 ([#2929](https://github.com/hrzlgnm/mdns-browser/issues/2929)) ([eb93b2a](https://github.com/hrzlgnm/mdns-browser/commit/eb93b2a16ea3e2d3cc1f1bb644ea13f34a09a99c))
* update dependency svelte-check to v4.7.7 ([#2928](https://github.com/hrzlgnm/mdns-browser/issues/2928)) ([7f0840e](https://github.com/hrzlgnm/mdns-browser/commit/7f0840e25ee49484eaabf94f882fcd69bb8443a7))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 8279aeb ([#2936](https://github.com/hrzlgnm/mdns-browser/issues/2936)) ([4f8fb76](https://github.com/hrzlgnm/mdns-browser/commit/4f8fb76e050bc2abfd40e97865e1de11723d942e))
* update rust crate tokio to v1.54.0 ([#2931](https://github.com/hrzlgnm/mdns-browser/issues/2931)) ([ed06c1f](https://github.com/hrzlgnm/mdns-browser/commit/ed06c1fb44ec7008e05322a5ad38cb34cef3cf44))
* update rust crate webkit2gtk-nvidia-quirk to v2.3.0 ([#2938](https://github.com/hrzlgnm/mdns-browser/issues/2938)) ([0ee1851](https://github.com/hrzlgnm/mdns-browser/commit/0ee18510bb4f9bd1bb6f2734ee071d2ddeb2d9d5))
* update swatinem/rust-cache digest to d1527c8 ([#2937](https://github.com/hrzlgnm/mdns-browser/issues/2937)) ([17a3cbc](https://github.com/hrzlgnm/mdns-browser/commit/17a3cbce736f6949bdc71ab510af29c8158dcbac))
* update tauri-plugin-android-update to v0.3.5 ([#2940](https://github.com/hrzlgnm/mdns-browser/issues/2940)) ([eac3917](https://github.com/hrzlgnm/mdns-browser/commit/eac39173c0f47d62f7d65de2c6ccffef3643b879))


### Miscellaneous Chores

* gate release PRs on a fully maximized Cargo.lock ([#2934](https://github.com/hrzlgnm/mdns-browser/issues/2934)) ([9e26829](https://github.com/hrzlgnm/mdns-browser/commit/9e268297b0c81fc39fdb0e5b5f4530be67601d8c))
* remove release-guard in favor of failure handler ([#2927](https://github.com/hrzlgnm/mdns-browser/issues/2927)) ([c64e243](https://github.com/hrzlgnm/mdns-browser/commit/c64e2433d024690758446063bdc75b2645b4a526))
* sync Cargo.lock minimally in release workflow ([#2932](https://github.com/hrzlgnm/mdns-browser/issues/2932)) ([f3d047b](https://github.com/hrzlgnm/mdns-browser/commit/f3d047ba074b4fbb3bdda9b82b5cc72bb3c72903))

## [2.9.3](https://github.com/hrzlgnm/mdns-browser/compare/v2.9.2...v2.9.3) (2026-10-19)


### Dependencies

* lock file maintenance ([#2913](https://github.com/hrzlgnm/mdns-browser/issues/2913)) ([7f73c50](https://github.com/hrzlgnm/mdns-browser/commit/7f73c5024b389c25ea140200febaf4fa061e1edf))
* lock file maintenance ([#2921](https://github.com/hrzlgnm/mdns-browser/issues/2921)) ([171a2da](https://github.com/hrzlgnm/mdns-browser/commit/171a2da1af887c025df7fb0dc91d46fd2b9120bc))
* lock file maintenance ([#2924](https://github.com/hrzlgnm/mdns-browser/issues/2924)) ([2f534bc](https://github.com/hrzlgnm/mdns-browser/commit/2f534bce95394901c74e88a1e19ef12787bbc714))
* lock file maintenance ([#2926](https://github.com/hrzlgnm/mdns-browser/issues/2926)) ([fb17afb](https://github.com/hrzlgnm/mdns-browser/commit/fb17afbf16f89c218051c92b334f7ccaf2d0d177))
* update dependency @sveltejs/kit to v3.1.0 ([#2918](https://github.com/hrzlgnm/mdns-browser/issues/2918)) ([77172c2](https://github.com/hrzlgnm/mdns-browser/commit/77172c2a724a2141fd3c934462a730e8cdf31db8))
* update dependency tauri-plugin-mdns-api to v0.4.5 ([#2925](https://github.com/hrzlgnm/mdns-browser/issues/2925)) ([9495c40](https://github.com/hrzlgnm/mdns-browser/commit/9495c4082375d755a87680396308b8ed9f516957))
* update dependency vitest to v5.0.5 ([#2919](https://github.com/hrzlgnm/mdns-browser/issues/2919)) ([a3296fe](https://github.com/hrzlgnm/mdns-browser/commit/a3296fecd58183056ffee523abbc400aefb4837c))
* update dtolnay/rust-toolchain digest to b725eda ([#2910](https://github.com/hrzlgnm/mdns-browser/issues/2910)) ([c60bb35](https://github.com/hrzlgnm/mdns-browser/commit/c60bb35847885f84534029f9c98f077de2c909ed))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 7919adb ([#2917](https://github.com/hrzlgnm/mdns-browser/issues/2917)) ([a7fd9cb](https://github.com/hrzlgnm/mdns-browser/commit/a7fd9cbd169625e3a2ce6f9d0c32b090342ad67d))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to a2bdf33 ([#2915](https://github.com/hrzlgnm/mdns-browser/issues/2915)) ([2efb921](https://github.com/hrzlgnm/mdns-browser/commit/2efb921ec811c24462ee933bf3a51d6439823903))
* update pnpm to v12.13.0 ([#2912](https://github.com/hrzlgnm/mdns-browser/issues/2912)) ([4c1f309](https://github.com/hrzlgnm/mdns-browser/commit/4c1f309ca25e93f29084f174fda5b629b43f9ada))
* update pnpm to v12.14.0 ([#2920](https://github.com/hrzlgnm/mdns-browser/issues/2920)) ([17ea63a](https://github.com/hrzlgnm/mdns-browser/commit/17ea63a79ba874188aa215cfa375543f17855895))
* update rust crate tauri-plugin-mdns to v0.4.5 ([#2922](https://github.com/hrzlgnm/mdns-browser/issues/2922)) ([bcc4b2d](https://github.com/hrzlgnm/mdns-browser/commit/bcc4b2dfded9cf20f6a081770b62a89b0e6feb57))
* update tauri-plugin-android-update to v0.3.4 ([#2923](https://github.com/hrzlgnm/mdns-browser/issues/2923)) ([190647a](https://github.com/hrzlgnm/mdns-browser/commit/190647a7bbba9d5838d765158165c3d13e7c3660))
* update ubuntu:latest docker digest to 2e27ff3 ([#2914](https://github.com/hrzlgnm/mdns-browser/issues/2914)) ([c440af5](https://github.com/hrzlgnm/mdns-browser/commit/c440af5a885b21a00071e56a7bd421f603fef8f5))
* update ubuntu:latest docker digest to c098726 ([#2916](https://github.com/hrzlgnm/mdns-browser/issues/2916)) ([26fc495](https://github.com/hrzlgnm/mdns-browser/commit/26fc4956cc48ed5104469cae6d846fbc76868106))

## [2.9.2](https://github.com/hrzlgnm/mdns-browser/compare/v2.9.1...v2.9.2) (2026-10-15)


### Bug Fixes

* attribute Inter font under SIL OFL 1.1 ([#2908](https://github.com/hrzlgnm/mdns-browser/issues/2908)) ([d2ee129](https://github.com/hrzlgnm/mdns-browser/commit/d2ee129386e7e7b997f0f68b2749e09192b0687b))
* declare OFL-1.1 in mdns-browser-bin AUR license array ([#2909](https://github.com/hrzlgnm/mdns-browser/issues/2909)) ([cf0234b](https://github.com/hrzlgnm/mdns-browser/commit/cf0234b36402a6cbfe0ff49282ac598bc78e1ba8))


### Dependencies

* lock file maintenance ([#2890](https://github.com/hrzlgnm/mdns-browser/issues/2890)) ([c225107](https://github.com/hrzlgnm/mdns-browser/commit/c22510783e0852d15ead16098f45347d816185db))
* update actions/setup-java digest to b843ebf ([#2901](https://github.com/hrzlgnm/mdns-browser/issues/2901)) ([270f322](https://github.com/hrzlgnm/mdns-browser/commit/270f322bfa07007319cd4ba74f9b05240519d12d))
* update archlinux:base-devel docker digest to 0616799 ([#2895](https://github.com/hrzlgnm/mdns-browser/issues/2895)) ([a102613](https://github.com/hrzlgnm/mdns-browser/commit/a1026136f7690eecc84cc96392c083ceb70fb4d6))
* update dependency @types/node to v26.6.5 ([#2896](https://github.com/hrzlgnm/mdns-browser/issues/2896)) ([8301f6c](https://github.com/hrzlgnm/mdns-browser/commit/8301f6cddf9fe5dc121f0c163fbfd3c5fc4ecd3f))
* update dependency eslint-plugin-svelte to v3.23.1 ([#2892](https://github.com/hrzlgnm/mdns-browser/issues/2892)) ([32b84bc](https://github.com/hrzlgnm/mdns-browser/commit/32b84bc0f6ad725e10e09d5a86fe2aaf45e9af0c))
* update dependency komac to v2.17.1 ([#2905](https://github.com/hrzlgnm/mdns-browser/issues/2905)) ([95a463c](https://github.com/hrzlgnm/mdns-browser/commit/95a463c40a976da89e7908b20bc18b8cbd50548c))
* update dependency prettier to v3.9.10 ([#2899](https://github.com/hrzlgnm/mdns-browser/issues/2899)) ([c33dc60](https://github.com/hrzlgnm/mdns-browser/commit/c33dc60d1b5ffde27bfad20fe72a5b620c0e0a8f))
* update dependency typescript-eslint to v8.71.2 ([#2907](https://github.com/hrzlgnm/mdns-browser/issues/2907)) ([b8f7cd2](https://github.com/hrzlgnm/mdns-browser/commit/b8f7cd230e10914ac821c09878c0bfb70c804230))
* update dependency vitest to v5.0.4 ([#2906](https://github.com/hrzlgnm/mdns-browser/issues/2906)) ([f801e3b](https://github.com/hrzlgnm/mdns-browser/commit/f801e3b23e1f3b60b33dfc29bb5c7275db71b397))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 16cf499 ([#2898](https://github.com/hrzlgnm/mdns-browser/issues/2898)) ([4881861](https://github.com/hrzlgnm/mdns-browser/commit/488186172209857c060ec4939aea29054cc494d5))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 688d060 ([#2903](https://github.com/hrzlgnm/mdns-browser/issues/2903)) ([428cbe1](https://github.com/hrzlgnm/mdns-browser/commit/428cbe16808bd99c548c979d68c1dda4dfd92329))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 6ab9b30 ([#2904](https://github.com/hrzlgnm/mdns-browser/issues/2904)) ([02b2d01](https://github.com/hrzlgnm/mdns-browser/commit/02b2d0167e2f189feda2c6c1e5be0e945841fd14))
* update pnpm to v12.11.0 ([#2893](https://github.com/hrzlgnm/mdns-browser/issues/2893)) ([40242f7](https://github.com/hrzlgnm/mdns-browser/commit/40242f79e0e85eecc4893bb56c24d368bef9dca8))
* update pnpm to v12.11.1 ([#2894](https://github.com/hrzlgnm/mdns-browser/issues/2894)) ([6ae0f77](https://github.com/hrzlgnm/mdns-browser/commit/6ae0f7778caf0367f83ce561c2a06e084b061a48))
* update pnpm to v12.11.2 ([#2897](https://github.com/hrzlgnm/mdns-browser/issues/2897)) ([ab8ce00](https://github.com/hrzlgnm/mdns-browser/commit/ab8ce00f453f6c15d5e7f6f5f6b2ff37cd84d8ae))
* update rust crate tokio to v1.53.3 ([#2900](https://github.com/hrzlgnm/mdns-browser/issues/2900)) ([6ffe538](https://github.com/hrzlgnm/mdns-browser/commit/6ffe53814086222fe3409e7ba5e9aa7c751f4563))
* update tauri monorepo ([#2902](https://github.com/hrzlgnm/mdns-browser/issues/2902)) ([879033e](https://github.com/hrzlgnm/mdns-browser/commit/879033e9e42ad7a6c4051397c7e05bbb20dd31f5))

## [2.9.1](https://github.com/hrzlgnm/mdns-browser/compare/v2.9.0...v2.9.1) (2026-10-11)


### Dependencies

* lock file maintenance ([#2889](https://github.com/hrzlgnm/mdns-browser/issues/2889)) ([e2ecf7e](https://github.com/hrzlgnm/mdns-browser/commit/e2ecf7e9e65f313ab030b36406d7d34174dc1edd))
* update dependency @sveltejs/kit to v3.0.1 ([#2816](https://github.com/hrzlgnm/mdns-browser/issues/2816)) ([b9b40d7](https://github.com/hrzlgnm/mdns-browser/commit/b9b40d70d23e339dc4d31c170ca567df11aca27b))
* update dependency svelte to v5.57.2 ([#2879](https://github.com/hrzlgnm/mdns-browser/issues/2879)) ([98b6707](https://github.com/hrzlgnm/mdns-browser/commit/98b67073de65b0f6cdd76dbea6c257f65369882e))
* update dependency typescript-eslint to v8.71.1 ([#2872](https://github.com/hrzlgnm/mdns-browser/issues/2872)) ([b320597](https://github.com/hrzlgnm/mdns-browser/commit/b320597a52507fca385855e469565fe662b2658f))
* update dependency vite to v8.3.3 ([#2875](https://github.com/hrzlgnm/mdns-browser/issues/2875)) ([390ac3a](https://github.com/hrzlgnm/mdns-browser/commit/390ac3a261dcfaabe7aeb1c3f1712979bb099c5b))
* update dependency vite to v8.3.4 ([#2884](https://github.com/hrzlgnm/mdns-browser/issues/2884)) ([65b18f5](https://github.com/hrzlgnm/mdns-browser/commit/65b18f5fb8b478a9e63748d3d3d1df2341247da2))
* update dtolnay/rust-toolchain digest to 686976e ([#2874](https://github.com/hrzlgnm/mdns-browser/issues/2874)) ([977bd26](https://github.com/hrzlgnm/mdns-browser/commit/977bd26ffe393dccd3f7389996c7ccdeebc354dd))
* update mikepenz/action-junit-report digest to 6ef3fdc ([#2871](https://github.com/hrzlgnm/mdns-browser/issues/2871)) ([b25a121](https://github.com/hrzlgnm/mdns-browser/commit/b25a121636a0b21523eee0f70dad34690c7d7cce))
* update pnpm to v12.10.0 ([#2877](https://github.com/hrzlgnm/mdns-browser/issues/2877)) ([f537ca1](https://github.com/hrzlgnm/mdns-browser/commit/f537ca1f53df2c5a7cf7596b23e2515c5b8662b3))
* update pnpm to v12.10.1 ([#2880](https://github.com/hrzlgnm/mdns-browser/issues/2880)) ([0cdc7c8](https://github.com/hrzlgnm/mdns-browser/commit/0cdc7c8b502b3a0f68318c5dc9672a650f8a92ce))
* update rust crate serde_json to v1.0.152 ([#2882](https://github.com/hrzlgnm/mdns-browser/issues/2882)) ([96f47ed](https://github.com/hrzlgnm/mdns-browser/commit/96f47edf62320d7ffc508f623c65468fa12fa17a))
* update rust crate serde_json to v1.0.153 ([#2885](https://github.com/hrzlgnm/mdns-browser/issues/2885)) ([4a20f8e](https://github.com/hrzlgnm/mdns-browser/commit/4a20f8e32b77a9b914069def9b5b56d4f845d8e2))
* update rust crate serde_json to v1.0.154 ([#2888](https://github.com/hrzlgnm/mdns-browser/issues/2888)) ([f8ab261](https://github.com/hrzlgnm/mdns-browser/commit/f8ab261ad705beaced287dbf6e5280fd2860bea1))
* update tauri monorepo ([#2881](https://github.com/hrzlgnm/mdns-browser/issues/2881)) ([5486506](https://github.com/hrzlgnm/mdns-browser/commit/548650635a6016e02b215aa0f43c7966cc554c3f))
* update tauri monorepo ([#2883](https://github.com/hrzlgnm/mdns-browser/issues/2883)) ([b89472b](https://github.com/hrzlgnm/mdns-browser/commit/b89472b6f15aa7f0daa4628ba321775f748ed09d))
* update tauri monorepo to v2.12.2 ([#2876](https://github.com/hrzlgnm/mdns-browser/issues/2876)) ([e7845fd](https://github.com/hrzlgnm/mdns-browser/commit/e7845fdd4315276c5f34bebbe1bae30b7a43f697))
* update tauri-plugin-android-update to v0.3.3 ([#2886](https://github.com/hrzlgnm/mdns-browser/issues/2886)) ([0e451e2](https://github.com/hrzlgnm/mdns-browser/commit/0e451e2f1cad31c4a346b4e1dd89d2396f7ea051))
* update tauri-plugin-mdns to v0.4.4 ([#2887](https://github.com/hrzlgnm/mdns-browser/issues/2887)) ([4b5b3d4](https://github.com/hrzlgnm/mdns-browser/commit/4b5b3d4acbb5a6e0a01f92815fdf3346ee0b02b6))


### Miscellaneous Chores

* use ubuntu-slim runner where safe ([#2878](https://github.com/hrzlgnm/mdns-browser/issues/2878)) ([bd44d80](https://github.com/hrzlgnm/mdns-browser/commit/bd44d80d138b4d9920fb842b192b9c702e406bbe))

## [2.9.0](https://github.com/hrzlgnm/mdns-browser/compare/v2.8.2...v2.9.0) (2026-10-08)


### Features

* publish partial release as pre-release on build failure ([#2859](https://github.com/hrzlgnm/mdns-browser/issues/2859)) ([57aba1e](https://github.com/hrzlgnm/mdns-browser/commit/57aba1e7ae67147add65a02d57b9c0be60f62fb3))
* sort TXT records by key case-insensitively in details view ([#2870](https://github.com/hrzlgnm/mdns-browser/issues/2870)) ([2cfb42e](https://github.com/hrzlgnm/mdns-browser/commit/2cfb42e9df205376306fa4a11f62abd8350ae4d0))


### Bug Fixes

* scope release fallback to repo and cover cancelled builds ([#2860](https://github.com/hrzlgnm/mdns-browser/issues/2860)) ([b04937f](https://github.com/hrzlgnm/mdns-browser/commit/b04937f6fec9e8f79316f3807dd97fe19ed97423))
* sort IP addresses numerically instead of lexicographically ([#2869](https://github.com/hrzlgnm/mdns-browser/issues/2869)) ([5725754](https://github.com/hrzlgnm/mdns-browser/commit/5725754c4c7960c44eb39d50684563ba938d9321))


### Dependencies

* update actions/download-artifact digest to 9000827 ([#2862](https://github.com/hrzlgnm/mdns-browser/issues/2862)) ([f6ae2f3](https://github.com/hrzlgnm/mdns-browser/commit/f6ae2f3115697d4ffa6015029bb0eb1880a419e6))
* update actions/setup-node digest to 949feb2 ([#2866](https://github.com/hrzlgnm/mdns-browser/issues/2866)) ([2dfa78c](https://github.com/hrzlgnm/mdns-browser/commit/2dfa78cb6a42d67fa2c58512bc242d6acf58add4))
* update actions/upload-artifact action to v7.0.2 ([#2864](https://github.com/hrzlgnm/mdns-browser/issues/2864)) ([dde124a](https://github.com/hrzlgnm/mdns-browser/commit/dde124a1492b71562aff4ad088911e9497aa041e))
* update actions/upload-artifact digest to cf430e0 ([#2863](https://github.com/hrzlgnm/mdns-browser/issues/2863)) ([5312b66](https://github.com/hrzlgnm/mdns-browser/commit/5312b661f3d26e848eb3615bb5c0c992d8803d69))
* update archlinux:base-devel docker digest to 996c3a1 ([#2855](https://github.com/hrzlgnm/mdns-browser/issues/2855)) ([15c2abd](https://github.com/hrzlgnm/mdns-browser/commit/15c2abd34d3773151241d2f8b1789fce6acf1010))
* update dependency cargo-nextest to v0.9.148 ([#2867](https://github.com/hrzlgnm/mdns-browser/issues/2867)) ([c9764e4](https://github.com/hrzlgnm/mdns-browser/commit/c9764e4848bc8e3d8a495a69eb5c4fbe94294063))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to e288d40 ([#2857](https://github.com/hrzlgnm/mdns-browser/issues/2857)) ([88c2766](https://github.com/hrzlgnm/mdns-browser/commit/88c27663e311b1561887abda41ac26b126faca71))
* update pnpm to v12.9.0 ([#2858](https://github.com/hrzlgnm/mdns-browser/issues/2858)) ([07bb8bf](https://github.com/hrzlgnm/mdns-browser/commit/07bb8bfac35c6f3ae3fb28c59a3075a265c56ccc))
* update pnpm to v12.9.1 ([#2861](https://github.com/hrzlgnm/mdns-browser/issues/2861)) ([4cc0d88](https://github.com/hrzlgnm/mdns-browser/commit/4cc0d880461032a01f1406375c29c0fee5e80dc2))
* update tauri monorepo to v2.13.2 ([#2865](https://github.com/hrzlgnm/mdns-browser/issues/2865)) ([8fcd04d](https://github.com/hrzlgnm/mdns-browser/commit/8fcd04d1c41c02d323394294cb73e2e1eeae7444))

## [2.8.2](https://github.com/hrzlgnm/mdns-browser/compare/v2.8.1...v2.8.2) (2026-10-05)


### Bug Fixes

* restart instance browsing on app foreground ([#2851](https://github.com/hrzlgnm/mdns-browser/issues/2851)) ([d999fb2](https://github.com/hrzlgnm/mdns-browser/commit/d999fb2044b1b7d9232c52d5efe4525993c4737a))


### Dependencies

* update dependency eslint to v10.12.0 ([#2854](https://github.com/hrzlgnm/mdns-browser/issues/2854)) ([e071727](https://github.com/hrzlgnm/mdns-browser/commit/e071727c97d3aa9075b6bd1e761e805908da3885))
* update tauri-plugin-mdns to v0.4.2 ([#2853](https://github.com/hrzlgnm/mdns-browser/issues/2853)) ([7007307](https://github.com/hrzlgnm/mdns-browser/commit/70073078a7393f91f340846aaf516cf6bb54c88d))

## [2.8.1](https://github.com/hrzlgnm/mdns-browser/compare/v2.8.0...v2.8.1) (2026-10-05)


### Bug Fixes

* contain scroll chaining in dropdowns and details dialog ([#2849](https://github.com/hrzlgnm/mdns-browser/issues/2849)) ([ca1f311](https://github.com/hrzlgnm/mdns-browser/commit/ca1f311767887dd180c8507c3b016670e8220628))

## [2.8.0](https://github.com/hrzlgnm/mdns-browser/compare/v2.7.0...v2.8.0) (2026-10-05)


### Features

* fire service-type tutorial at most once ([#2843](https://github.com/hrzlgnm/mdns-browser/issues/2843)) ([9fadbaf](https://github.com/hrzlgnm/mdns-browser/commit/9fadbaf89fadc5586b17ba91d4726861075b1397))
* use themed custom dropdown for sort order ([#2841](https://github.com/hrzlgnm/mdns-browser/issues/2841)) ([4a13b04](https://github.com/hrzlgnm/mdns-browser/commit/4a13b0472a443ee1ef1c5254277d9208f291bb0d))


### Bug Fixes

* expose theme dropdown state to assistive technology ([#2845](https://github.com/hrzlgnm/mdns-browser/issues/2845)) ([91b7704](https://github.com/hrzlgnm/mdns-browser/commit/91b77042de4bf0501356590d8e5fc710f3ede3b2))
* make keyboard-navigated listbox option visible in light themes ([#2847](https://github.com/hrzlgnm/mdns-browser/issues/2847)) ([f4b94a7](https://github.com/hrzlgnm/mdns-browser/commit/f4b94a71d9d7388ed4c71cee480899ec7291ee45))
* scroll listboxes to follow keyboard focus ([#2846](https://github.com/hrzlgnm/mdns-browser/issues/2846)) ([33c046e](https://github.com/hrzlgnm/mdns-browser/commit/33c046e3790b79d38527c4af629be605c09ed46e))
* stop tutorial timer on first user interaction ([#2842](https://github.com/hrzlgnm/mdns-browser/issues/2842)) ([89e642c](https://github.com/hrzlgnm/mdns-browser/commit/89e642c4b022189f3714aecdc5cc0f3ee618cad6))

## [2.7.0](https://github.com/hrzlgnm/mdns-browser/compare/v2.6.2...v2.7.0) (2026-10-05)


### Features

* use themed custom dropdown for theme selector ([#2836](https://github.com/hrzlgnm/mdns-browser/issues/2836)) ([68e0736](https://github.com/hrzlgnm/mdns-browser/commit/68e0736213238480d272424df55faefce43c8a38))


### Bug Fixes

* **aur:** drop removed models package from source build tests ([#2829](https://github.com/hrzlgnm/mdns-browser/issues/2829)) ([0fd7032](https://github.com/hrzlgnm/mdns-browser/commit/0fd70322b69ecb5e36b0bab7e7fc7fc82cb933f5))
* **aur:** skip publish when AUR already matches the release ([#2831](https://github.com/hrzlgnm/mdns-browser/issues/2831)) ([9ad29af](https://github.com/hrzlgnm/mdns-browser/commit/9ad29af0e3670a91589b7a7cff17c41a5cd75ce2))
* expand service-type suggestions on tutorial timer focus ([#2834](https://github.com/hrzlgnm/mdns-browser/issues/2834)) ([b8bac04](https://github.com/hrzlgnm/mdns-browser/commit/b8bac042c2a727dbdf3cd1983369b98ad9c5d70a))
* **homebrew:** rebase tap checkout before pushing ([#2833](https://github.com/hrzlgnm/mdns-browser/issues/2833)) ([61cb740](https://github.com/hrzlgnm/mdns-browser/commit/61cb74008764dd5c8f4064fec80b44f9bde7d720))
* show interface addresses as tooltip, not label text ([#2838](https://github.com/hrzlgnm/mdns-browser/issues/2838)) ([be8b310](https://github.com/hrzlgnm/mdns-browser/commit/be8b3102b1e51f41408c47d68228b982ed96db4e))
* style metric items like themed inputs ([#2837](https://github.com/hrzlgnm/mdns-browser/issues/2837)) ([ec1f752](https://github.com/hrzlgnm/mdns-browser/commit/ec1f75261da164e460c82e298d2cdf75202e2428))


### Dependencies

* update hrzlgnm/actions action to v2.14.11 ([#2832](https://github.com/hrzlgnm/mdns-browser/issues/2832)) ([213e3c7](https://github.com/hrzlgnm/mdns-browser/commit/213e3c725b1a5a5069f84fa05d8bd7ad17facf29))
* update mikepenz/action-junit-report digest to b7b80d7 ([#2840](https://github.com/hrzlgnm/mdns-browser/issues/2840)) ([daef856](https://github.com/hrzlgnm/mdns-browser/commit/daef85680bbfcc648b8dca36b6c8352855d70f51))

## [2.6.2](https://github.com/hrzlgnm/mdns-browser/compare/v2.6.1...v2.6.2) (2026-10-05)


### Dependencies

* lock file maintenance ([#2828](https://github.com/hrzlgnm/mdns-browser/issues/2828)) ([16502c4](https://github.com/hrzlgnm/mdns-browser/commit/16502c4f7e03520d7fa6e9491f9ab2442139e781))
* update tauri-plugin-android-update to v0.3.1 ([#2826](https://github.com/hrzlgnm/mdns-browser/issues/2826)) ([f1d48a7](https://github.com/hrzlgnm/mdns-browser/commit/f1d48a7cb0c88f95506c7e787b85471c9c34dd28))
* update tauri-plugin-mdns to 0.4 ([#2824](https://github.com/hrzlgnm/mdns-browser/issues/2824)) ([54b3c0c](https://github.com/hrzlgnm/mdns-browser/commit/54b3c0c6030ffd4d03aa6a671ae4e856c874d161))
* update tauri-plugin-mdns to v0.4.1 ([#2827](https://github.com/hrzlgnm/mdns-browser/issues/2827)) ([7202e3d](https://github.com/hrzlgnm/mdns-browser/commit/7202e3d24a27ccdb71d70287ef0f9f5a4b57bf11))

## [2.6.1](https://github.com/hrzlgnm/mdns-browser/compare/v2.6.0...v2.6.1) (2026-10-04)


### Bug Fixes

* group hrzlgnm plugin crate + npm API updates in one Renovate PR ([#2821](https://github.com/hrzlgnm/mdns-browser/issues/2821)) ([f3e545d](https://github.com/hrzlgnm/mdns-browser/commit/f3e545d0ee6a20bdb84f47482df6579715cd5a30))


### Dependencies

* update tauri-plugin-mdns to v0.3.2 ([#2823](https://github.com/hrzlgnm/mdns-browser/issues/2823)) ([1702bea](https://github.com/hrzlgnm/mdns-browser/commit/1702beac990c9855ef55de32656e2d9175890940))

## [2.6.0](https://github.com/hrzlgnm/mdns-browser/compare/v2.5.6...v2.6.0) (2026-10-04)


### Features

* browse via tauri-plugin-mdns ([#2811](https://github.com/hrzlgnm/mdns-browser/issues/2811)) ([04ef9d2](https://github.com/hrzlgnm/mdns-browser/commit/04ef9d2c266da4dd4417aaea3362e82bf2b8aa9d))
* migrate to SvelteKit v3 ([#2818](https://github.com/hrzlgnm/mdns-browser/issues/2818)) ([27d4384](https://github.com/hrzlgnm/mdns-browser/commit/27d4384f7f52d1f3762f397a0257a07c18357908))


### Bug Fixes

* exempt hrzlgnm plugin npm packages from Renovate minimum release age ([#2817](https://github.com/hrzlgnm/mdns-browser/issues/2817)) ([35fd14d](https://github.com/hrzlgnm/mdns-browser/commit/35fd14d05f6cbc3e35655df7cf930033451f33e9))


### Dependencies

* update dependency @sveltejs/adapter-static to v4 ([#2814](https://github.com/hrzlgnm/mdns-browser/issues/2814)) ([b6e2461](https://github.com/hrzlgnm/mdns-browser/commit/b6e246119c5079c4c2c1a050f9336a9cf46670e7))
* update dependency tauri-plugin-mdns-api to v0.3.1 ([#2815](https://github.com/hrzlgnm/mdns-browser/issues/2815)) ([a696292](https://github.com/hrzlgnm/mdns-browser/commit/a696292357602ffa7bb09ed555d67e8d69590487))
* update dependency vite to v8.3.2 ([#2809](https://github.com/hrzlgnm/mdns-browser/issues/2809)) ([3f4a379](https://github.com/hrzlgnm/mdns-browser/commit/3f4a37996b7f40cd3b85cc9291238717190d2e79))
* update rust crate tauri-plugin-mdns to v0.3.1 ([#2813](https://github.com/hrzlgnm/mdns-browser/issues/2813)) ([5b67b27](https://github.com/hrzlgnm/mdns-browser/commit/5b67b2775afc796e39fc730dc1f5c6589d7a1f00))


### Miscellaneous Chores

* build Android releases on Java 21 ([#2812](https://github.com/hrzlgnm/mdns-browser/issues/2812)) ([a9f1dab](https://github.com/hrzlgnm/mdns-browser/commit/a9f1dabebc7e461a37be56328f2194898533cd9c))

## [2.5.6](https://github.com/hrzlgnm/mdns-browser/compare/v2.5.5...v2.5.6) (2026-10-04)


### Bug Fixes

* show splashscreen programmatically to avoid GTK titlebar warning ([#2806](https://github.com/hrzlgnm/mdns-browser/issues/2806)) ([466e797](https://github.com/hrzlgnm/mdns-browser/commit/466e7974a28c416aa226ae521f3c09e3060a10d6))


### Dependencies

* lock file maintenance ([#2808](https://github.com/hrzlgnm/mdns-browser/issues/2808)) ([f5d0657](https://github.com/hrzlgnm/mdns-browser/commit/f5d0657fc387bbbc963c2ab0d8af4335ec1a5719))
* update dependency globals to v17.13.0 ([#2804](https://github.com/hrzlgnm/mdns-browser/issues/2804)) ([9e2280a](https://github.com/hrzlgnm/mdns-browser/commit/9e2280abbd851afabe616b29cbd9fa6b5d1c3140))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 064b32d ([#2807](https://github.com/hrzlgnm/mdns-browser/issues/2807)) ([c5dc5ca](https://github.com/hrzlgnm/mdns-browser/commit/c5dc5caca1fffe8c26a056705bf4c731e9450db9))
* update pnpm to v12.8.2 ([#2802](https://github.com/hrzlgnm/mdns-browser/issues/2802)) ([e0afa4b](https://github.com/hrzlgnm/mdns-browser/commit/e0afa4b130cdb53da210e7fa502b76f87e9e02e0))
* update ubuntu:latest docker digest to f144425 ([#2803](https://github.com/hrzlgnm/mdns-browser/issues/2803)) ([6d5a213](https://github.com/hrzlgnm/mdns-browser/commit/6d5a2135d6015be7867ce32c13da9850ba5ac770))

## [2.5.5](https://github.com/hrzlgnm/mdns-browser/compare/v2.5.4...v2.5.5) (2026-10-03)


### Bug Fixes

* **android:** hold targetSdk at 36 to keep local-network access ([#2801](https://github.com/hrzlgnm/mdns-browser/issues/2801)) ([610af2a](https://github.com/hrzlgnm/mdns-browser/commit/610af2a65eb7cb9faa64c36f68aaa91c683f5304))


### Dependencies

* update dependency cargo-auditable to v0.7.7 ([#2797](https://github.com/hrzlgnm/mdns-browser/issues/2797)) ([513e4bd](https://github.com/hrzlgnm/mdns-browser/commit/513e4bd17e211743fbd963ed4184620c5c16edb9))
* update dependency tauri-plugin-android-update-api to ^0.3.0 ([#2800](https://github.com/hrzlgnm/mdns-browser/issues/2800)) ([50a6b04](https://github.com/hrzlgnm/mdns-browser/commit/50a6b0476a819ee15e7e44ec51a6cc057a6eafc8))
* update dependency typescript-eslint to v8.71.0 ([#2793](https://github.com/hrzlgnm/mdns-browser/issues/2793)) ([f308328](https://github.com/hrzlgnm/mdns-browser/commit/f3083286f1d649f2ff7998b875728d24cba4518d))
* update dependency vitest to v5.0.3 ([#2798](https://github.com/hrzlgnm/mdns-browser/issues/2798)) ([39afad2](https://github.com/hrzlgnm/mdns-browser/commit/39afad2c38dff48484265f8c5fbc029835b3c0f1))
* update dtolnay/rust-toolchain digest to 89b1218 ([#2794](https://github.com/hrzlgnm/mdns-browser/issues/2794)) ([cd0943c](https://github.com/hrzlgnm/mdns-browser/commit/cd0943c4abe068bc55d5d8b33551b195d1bc8d9a))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 38f3f51 ([#2796](https://github.com/hrzlgnm/mdns-browser/issues/2796)) ([eed1ac9](https://github.com/hrzlgnm/mdns-browser/commit/eed1ac9a2a215549a9ac34d50ab098ac1aa6df60))
* update pnpm to v12.8.0 ([#2790](https://github.com/hrzlgnm/mdns-browser/issues/2790)) ([fa0960f](https://github.com/hrzlgnm/mdns-browser/commit/fa0960fac2db19eab32b0e1873cf1b71d5e5cd2d))
* update pnpm to v12.8.1 ([#2792](https://github.com/hrzlgnm/mdns-browser/issues/2792)) ([01c541e](https://github.com/hrzlgnm/mdns-browser/commit/01c541e295d35d5dbd220206ee2ac10d83a9b24c))
* update rust crate tokio to v1.53.2 ([#2799](https://github.com/hrzlgnm/mdns-browser/issues/2799)) ([76fd2b8](https://github.com/hrzlgnm/mdns-browser/commit/76fd2b841f671c4cefeddb32c2ca5b6cd3679da3))
* update tauri monorepo ([#2789](https://github.com/hrzlgnm/mdns-browser/issues/2789)) ([e0cdbc5](https://github.com/hrzlgnm/mdns-browser/commit/e0cdbc5f814be37f48184c6c7feffa63769eb2c3))
* update ubuntu:latest docker digest to 3595d7f ([#2795](https://github.com/hrzlgnm/mdns-browser/issues/2795)) ([e69fae6](https://github.com/hrzlgnm/mdns-browser/commit/e69fae6a761d98859702edcfa4735906ec31e4a2))

## [2.5.4](https://github.com/hrzlgnm/mdns-browser/compare/v2.5.3...v2.5.4) (2026-09-29)


### Dependencies

* lock file maintenance ([#2782](https://github.com/hrzlgnm/mdns-browser/issues/2782)) ([52647f6](https://github.com/hrzlgnm/mdns-browser/commit/52647f638d4383a45198afa455e9900878738166))
* update archlinux:base-devel docker digest to 51dd3d2 ([#2784](https://github.com/hrzlgnm/mdns-browser/issues/2784)) ([726cf5c](https://github.com/hrzlgnm/mdns-browser/commit/726cf5c30baf9900f14cbf5a673371a62c456c72))
* update dependency @sveltejs/vite-plugin-svelte to v7.3.1 ([#2777](https://github.com/hrzlgnm/mdns-browser/issues/2777)) ([5e912e9](https://github.com/hrzlgnm/mdns-browser/commit/5e912e94ee9f1c19d2fa3af244ca21a270a377de))
* update dependency @tauri-apps/api to v2.12.0 ([#2778](https://github.com/hrzlgnm/mdns-browser/issues/2778)) ([a73de08](https://github.com/hrzlgnm/mdns-browser/commit/a73de081ac4c7d17c3e2a25dc4269cd6c0c62908))
* update dependency prettier to v3.9.9 ([#2776](https://github.com/hrzlgnm/mdns-browser/issues/2776)) ([fb8b329](https://github.com/hrzlgnm/mdns-browser/commit/fb8b329795bac5d1073d13c9f0055371d6cb7f59))
* update dependency typescript-eslint to v8.70.1 ([#2773](https://github.com/hrzlgnm/mdns-browser/issues/2773)) ([22d7caa](https://github.com/hrzlgnm/mdns-browser/commit/22d7caa7e2819a596b0ddb8043c795d5de7f734e))
* update dependency vite to v8.3.1 ([#2781](https://github.com/hrzlgnm/mdns-browser/issues/2781)) ([9b279e5](https://github.com/hrzlgnm/mdns-browser/commit/9b279e53094e6373967af999fa00e05a1272fb1f))
* update dependency vitest to v5.0.2 ([#2783](https://github.com/hrzlgnm/mdns-browser/issues/2783)) ([c5a6951](https://github.com/hrzlgnm/mdns-browser/commit/c5a6951f52aed0e1565dff7747375cada54c4570))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 56fbd74 ([#2785](https://github.com/hrzlgnm/mdns-browser/issues/2785)) ([94d2dd7](https://github.com/hrzlgnm/mdns-browser/commit/94d2dd7f1b6d36d0b1de58b5ab96f4a47a1c303b))
* update hrzlgnm/actions action to v2.14.10 ([#2774](https://github.com/hrzlgnm/mdns-browser/issues/2774)) ([cb8b952](https://github.com/hrzlgnm/mdns-browser/commit/cb8b95227660cd1050d6ca92325629e95d0e4bfe))
* update pnpm to v12.5.1 ([#2770](https://github.com/hrzlgnm/mdns-browser/issues/2770)) ([15e3cfa](https://github.com/hrzlgnm/mdns-browser/commit/15e3cfad9e11c395ef7dc14cd2d70baac38a8e48))
* update pnpm to v12.6.0 ([#2775](https://github.com/hrzlgnm/mdns-browser/issues/2775)) ([abad72d](https://github.com/hrzlgnm/mdns-browser/commit/abad72d3899081054ece76ddab6a7ae339895ff5))
* update pnpm to v12.7.0 ([#2786](https://github.com/hrzlgnm/mdns-browser/issues/2786)) ([de0683a](https://github.com/hrzlgnm/mdns-browser/commit/de0683a48f8891be49ce35cd262544f8afcc7e12))
* update rust crate serde_with to v3.24.0 ([#2779](https://github.com/hrzlgnm/mdns-browser/issues/2779)) ([51081da](https://github.com/hrzlgnm/mdns-browser/commit/51081dad1705e5a3e21420f0c6b25a3047dc1901))
* update rust crate tauri-plugin-android-update to 0.3 ([#2787](https://github.com/hrzlgnm/mdns-browser/issues/2787)) ([e9ef209](https://github.com/hrzlgnm/mdns-browser/commit/e9ef2097c64eb036ed5e53b088ba1c792d02014e))
* update rust crate thiserror to v2.0.21 ([#2772](https://github.com/hrzlgnm/mdns-browser/issues/2772)) ([ffbb376](https://github.com/hrzlgnm/mdns-browser/commit/ffbb376382dfe1fc4a3e751e93a0fe00d3720951))
* update tauri monorepo ([#2780](https://github.com/hrzlgnm/mdns-browser/issues/2780)) ([6c31844](https://github.com/hrzlgnm/mdns-browser/commit/6c318441f1eb92738cbffac4405d9871547ef5d5))
* update tauri monorepo ([#2788](https://github.com/hrzlgnm/mdns-browser/issues/2788)) ([7733bd1](https://github.com/hrzlgnm/mdns-browser/commit/7733bd1f44482f700d4803ff22bf027a3f4efa63))

## [2.5.3](https://github.com/hrzlgnm/mdns-browser/compare/v2.5.2...v2.5.3) (2026-09-22)


### Dependencies

* lock file maintenance ([#2761](https://github.com/hrzlgnm/mdns-browser/issues/2761)) ([f9b9763](https://github.com/hrzlgnm/mdns-browser/commit/f9b97637a9c3457bb2a408e7eb144054ac8ce77f))
* update archlinux:base-devel docker digest to 8745817 ([#2764](https://github.com/hrzlgnm/mdns-browser/issues/2764)) ([18028b0](https://github.com/hrzlgnm/mdns-browser/commit/18028b06623f99cf4aa601bf404ea8c45372ec93))
* update dependency cargo-nextest to v0.9.146 ([#2765](https://github.com/hrzlgnm/mdns-browser/issues/2765)) ([c6a7a4c](https://github.com/hrzlgnm/mdns-browser/commit/c6a7a4c16ac81b84fb1e858ebdb3869f75bafad6))
* update dependency eslint to v10.11.0 ([#2766](https://github.com/hrzlgnm/mdns-browser/issues/2766)) ([d07eb0f](https://github.com/hrzlgnm/mdns-browser/commit/d07eb0f7b87c0f5beb94f6bc4918101f56cba49e))
* update dependency prettier to v3.9.8 ([#2760](https://github.com/hrzlgnm/mdns-browser/issues/2760)) ([0ffa39a](https://github.com/hrzlgnm/mdns-browser/commit/0ffa39abc426f9609978e2143abe3eb83dd47a59))
* update dependency svelte to v5.57.1 ([#2769](https://github.com/hrzlgnm/mdns-browser/issues/2769)) ([a253a18](https://github.com/hrzlgnm/mdns-browser/commit/a253a1804692f5b8b1dfa645eb0014772c746092))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to dcf9a1a ([#2768](https://github.com/hrzlgnm/mdns-browser/issues/2768)) ([c58758b](https://github.com/hrzlgnm/mdns-browser/commit/c58758b6fa10a99bc1f4a5ee35bad1607f99a5b8))
* update pnpm to v12.5.0 ([#2767](https://github.com/hrzlgnm/mdns-browser/issues/2767)) ([e7c4bbc](https://github.com/hrzlgnm/mdns-browser/commit/e7c4bbc342e8fd6f7af7e96bb79fddf41f33a26f))
* update rust crate mdns-sd to v0.21.4 ([#2763](https://github.com/hrzlgnm/mdns-browser/issues/2763)) ([59b2e3a](https://github.com/hrzlgnm/mdns-browser/commit/59b2e3ac1711a54c330d81c140f063eafdbd0231))

## [2.5.2](https://github.com/hrzlgnm/mdns-browser/compare/v2.5.1...v2.5.2) (2026-09-20)


### Bug Fixes

* theme the toast with the selected theme's accent color ([#2757](https://github.com/hrzlgnm/mdns-browser/issues/2757)) ([e8fb1c9](https://github.com/hrzlgnm/mdns-browser/commit/e8fb1c9dcd2e2207e01a69bc5e48a8dc71d2db12))


### Code Refactoring

* replace dead shadow CSS variables with semantic ones ([#2758](https://github.com/hrzlgnm/mdns-browser/issues/2758)) ([6a85d8e](https://github.com/hrzlgnm/mdns-browser/commit/6a85d8e1af8e38fa3500162985ca57bedee3e330))

## [2.5.1](https://github.com/hrzlgnm/mdns-browser/compare/v2.5.0...v2.5.1) (2026-09-20)


### Bug Fixes

* balance card table label/value hierarchy ([#2755](https://github.com/hrzlgnm/mdns-browser/issues/2755)) ([8012b13](https://github.com/hrzlgnm/mdns-browser/commit/8012b138e6c58527095edd304adaabe2e21e11b2))
* theme buttons for all presets ([#2754](https://github.com/hrzlgnm/mdns-browser/issues/2754)) ([8a1ff60](https://github.com/hrzlgnm/mdns-browser/commit/8a1ff6012c641ca3d5d641b161a7365f7358c77c))

## [2.5.0](https://github.com/hrzlgnm/mdns-browser/compare/v2.4.0...v2.5.0) (2026-09-20)


### Features

* harden updater with signed versions and no downgrades ([#2752](https://github.com/hrzlgnm/mdns-browser/issues/2752)) ([f047255](https://github.com/hrzlgnm/mdns-browser/commit/f047255d6b332e03be98eed878fa33dc63483ea4))
* offer hostname URL in the extended URL menu ([#2753](https://github.com/hrzlgnm/mdns-browser/issues/2753)) ([04e0e86](https://github.com/hrzlgnm/mdns-browser/commit/04e0e86205e928ec34c59e911b8eda5bee28fa26))


### Dependencies

* update tauri monorepo ([#2750](https://github.com/hrzlgnm/mdns-browser/issues/2750)) ([f497f16](https://github.com/hrzlgnm/mdns-browser/commit/f497f1672483fedc41b0edc53b8e83f5da52581f))

## [2.4.0](https://github.com/hrzlgnm/mdns-browser/compare/v2.3.3...v2.4.0) (2026-09-19)


### Features

* offer a choice when a service resolves to several URLs ([#2747](https://github.com/hrzlgnm/mdns-browser/issues/2747)) ([2655250](https://github.com/hrzlgnm/mdns-browser/commit/2655250dc7d49186e1c85aba21ba4a99ac97e226))

## [2.3.3](https://github.com/hrzlgnm/mdns-browser/compare/v2.3.2...v2.3.3) (2026-09-19)


### Bug Fixes

* allow opening http(s) urls via the opener plugin ([#2745](https://github.com/hrzlgnm/mdns-browser/issues/2745)) ([1325207](https://github.com/hrzlgnm/mdns-browser/commit/1325207ad327c858125377ef500be54b83d8a330))
* start type discovery only after listeners attach ([#2746](https://github.com/hrzlgnm/mdns-browser/issues/2746)) ([efb64c2](https://github.com/hrzlgnm/mdns-browser/commit/efb64c229762d1f1c575fa843fad0a131f376705))


### Dependencies

* update dependency prettier to v3.9.7 ([#2748](https://github.com/hrzlgnm/mdns-browser/issues/2748)) ([0ce093d](https://github.com/hrzlgnm/mdns-browser/commit/0ce093da2f73cd2a2215f45403ddd8fb4c766113))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 6c55263 ([#2744](https://github.com/hrzlgnm/mdns-browser/issues/2744)) ([22ef495](https://github.com/hrzlgnm/mdns-browser/commit/22ef495e780207520e4e1f05fb17e406106a4f0f))
* update hrzlgnm/actions action to v2.14.9 ([#2743](https://github.com/hrzlgnm/mdns-browser/issues/2743)) ([b990e61](https://github.com/hrzlgnm/mdns-browser/commit/b990e617f30a407a49e29075b4a77a76b405ff3b))
* update rust crate webkit2gtk-nvidia-quirk to v2.2.0 ([#2740](https://github.com/hrzlgnm/mdns-browser/issues/2740)) ([debc572](https://github.com/hrzlgnm/mdns-browser/commit/debc57208395f4cacc5b89c1ca20a65e26a4ed62))
* update ubuntu:latest docker digest to da6fc2b ([#2742](https://github.com/hrzlgnm/mdns-browser/issues/2742)) ([32da99f](https://github.com/hrzlgnm/mdns-browser/commit/32da99f3293b9eaf812609e935ad092909925263))

## [2.3.2](https://github.com/hrzlgnm/mdns-browser/compare/v2.3.1...v2.3.2) (2026-09-18)


### Bug Fixes

* allow window and app theme sync via ACL ([#2739](https://github.com/hrzlgnm/mdns-browser/issues/2739)) ([f68299a](https://github.com/hrzlgnm/mdns-browser/commit/f68299a188971384c9f53588848ffa3b3851aff3))


### Dependencies

* update android-actions/setup-android digest to be39fa8 ([#2732](https://github.com/hrzlgnm/mdns-browser/issues/2732)) ([eb9c73b](https://github.com/hrzlgnm/mdns-browser/commit/eb9c73bd004031f07c4f126c3eb58c2a3c8a8c6f))
* update archlinux:base-devel docker digest to 4894f5a ([#2733](https://github.com/hrzlgnm/mdns-browser/issues/2733)) ([e32a208](https://github.com/hrzlgnm/mdns-browser/commit/e32a20859e37b50457dc88ce3814fb1ae77aeddc))
* update dependency @tauri-apps/plugin-store to v2.4.5 ([#2738](https://github.com/hrzlgnm/mdns-browser/issues/2738)) ([89e49ca](https://github.com/hrzlgnm/mdns-browser/commit/89e49ca88a6bddb70ab3bc1ed20406da412476a2))
* update dependency cargo-nextest to v0.9.145 ([#2730](https://github.com/hrzlgnm/mdns-browser/issues/2730)) ([60d656d](https://github.com/hrzlgnm/mdns-browser/commit/60d656d339a16eda83ef4cd401d8fc72c96a4d3b))
* update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 405ef58 ([#2735](https://github.com/hrzlgnm/mdns-browser/issues/2735)) ([1de4a7c](https://github.com/hrzlgnm/mdns-browser/commit/1de4a7cb336ed0128d775ac00d36033dbcf3d546))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to b7b5414 ([#2736](https://github.com/hrzlgnm/mdns-browser/issues/2736)) ([8963c80](https://github.com/hrzlgnm/mdns-browser/commit/8963c80d0240ac8f3c8e417784ff0112bc871850))
* update pnpm to v12.4.2 ([#2737](https://github.com/hrzlgnm/mdns-browser/issues/2737)) ([19d1e17](https://github.com/hrzlgnm/mdns-browser/commit/19d1e17d8607ef1f53c14dbd32480272662a5126))
* update ubuntu:latest docker digest to 9559ceb ([#2734](https://github.com/hrzlgnm/mdns-browser/issues/2734)) ([8f3e6fd](https://github.com/hrzlgnm/mdns-browser/commit/8f3e6fd1d34b0c0af3e4f1f3545509ceb875477f))

## [2.3.1](https://github.com/hrzlgnm/mdns-browser/compare/v2.3.0...v2.3.1) (2026-09-16)


### Bug Fixes

* detect release-please commits in CI skip check ([#2729](https://github.com/hrzlgnm/mdns-browser/issues/2729)) ([fbd3a9d](https://github.com/hrzlgnm/mdns-browser/commit/fbd3a9d20c50e2e8316dc043fe079a894b30eff4))
* exclude tauri packages from release age restrictions ([#2722](https://github.com/hrzlgnm/mdns-browser/issues/2722)) ([bbf321f](https://github.com/hrzlgnm/mdns-browser/commit/bbf321f9a460fa185423b12553b7477e8cd3b78b))


### Dependencies

* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 5d2ed62 ([#2728](https://github.com/hrzlgnm/mdns-browser/issues/2728)) ([dd379e4](https://github.com/hrzlgnm/mdns-browser/commit/dd379e449386204531e1e1e3cdcdfea9dccd623c))
* update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 715bfd8 ([#2726](https://github.com/hrzlgnm/mdns-browser/issues/2726)) ([de7d844](https://github.com/hrzlgnm/mdns-browser/commit/de7d844cef4258c5cb3cc97ce408191ed08bed83))
* update tauri monorepo to v2.4.5 ([#2721](https://github.com/hrzlgnm/mdns-browser/issues/2721)) ([1d92af3](https://github.com/hrzlgnm/mdns-browser/commit/1d92af357e76cfe9b73ec56d685b15e3e8a60683))
* update ubuntu:latest docker digest to 5cf058a ([#2724](https://github.com/hrzlgnm/mdns-browser/issues/2724)) ([506cc9b](https://github.com/hrzlgnm/mdns-browser/commit/506cc9b2e7ceeb2c71bccd3d74be98d2a1c60d2f))
* update ubuntu:latest docker digest to cd21a4f ([#2727](https://github.com/hrzlgnm/mdns-browser/issues/2727)) ([d51369b](https://github.com/hrzlgnm/mdns-browser/commit/d51369b1e1fc384d6050580037d559e511a4e406))


### Continuous Integration

* skip heavy jobs on release-tag pushes ([#2725](https://github.com/hrzlgnm/mdns-browser/issues/2725)) ([2f0b68c](https://github.com/hrzlgnm/mdns-browser/commit/2f0b68c952f438d329c98a6184743e148cb08270))

## [2.3.0](https://github.com/hrzlgnm/mdns-browser/compare/v2.2.2...v2.3.0) (2026-09-15)


### Features

* dispatch downstream packaging workflows explicitly after publish ([#2719](https://github.com/hrzlgnm/mdns-browser/issues/2719)) ([484a93c](https://github.com/hrzlgnm/mdns-browser/commit/484a93cc216450f7c563172f8a4f8068ea1c2fe0))

## [2.2.2](https://github.com/hrzlgnm/mdns-browser/compare/v2.2.1...v2.2.2) (2026-09-15)


### Bug Fixes

* add missing checkout step to publish job in release workflow ([#2715](https://github.com/hrzlgnm/mdns-browser/issues/2715)) ([2850ce7](https://github.com/hrzlgnm/mdns-browser/commit/2850ce7778e622712417a304f9723969c1a6baa6))
* drop persisted credentials from publish job checkout ([#2718](https://github.com/hrzlgnm/mdns-browser/issues/2718)) ([7eebaaf](https://github.com/hrzlgnm/mdns-browser/commit/7eebaaf7deefc2f781d12524c56c3745eed10471))


### Dependencies

* update hrzlgnm/actions action to v2.14.8 ([#2716](https://github.com/hrzlgnm/mdns-browser/issues/2716)) ([593cd67](https://github.com/hrzlgnm/mdns-browser/commit/593cd671af6b9190003dfe2fbbfd482119443a69))

## [2.2.1](https://github.com/hrzlgnm/mdns-browser/compare/v2.2.0...v2.2.1) (2026-09-15)


### Dependencies

* lock file maintenance ([#2711](https://github.com/hrzlgnm/mdns-browser/issues/2711)) ([bebed9c](https://github.com/hrzlgnm/mdns-browser/commit/bebed9c4fc361cba5c969d3c840b061d64f591ed))


### Continuous Integration

* guard releases against manual mid-build publish ([#2712](https://github.com/hrzlgnm/mdns-browser/issues/2712)) ([0a602a8](https://github.com/hrzlgnm/mdns-browser/commit/0a602a8485089daf878a78105ec41a613ca907f8))

## [2.2.0](https://github.com/hrzlgnm/mdns-browser/compare/v2.1.0...v2.2.0) (2026-09-15)


### Features

* forward frontend logs to the backend logger ([#2701](https://github.com/hrzlgnm/mdns-browser/issues/2701)) ([9728fe5](https://github.com/hrzlgnm/mdns-browser/commit/9728fe50503c50f60ba4e1b85c47605468083be8))


### Dependencies

* update hrzlgnm/actions action to v2.14.6 ([#2710](https://github.com/hrzlgnm/mdns-browser/issues/2710)) ([f76ee16](https://github.com/hrzlgnm/mdns-browser/commit/f76ee16e271af8b176efcf03fdef2c4701e8e0da))


### Documentation

* document release-please JSON formatting rule ([#2708](https://github.com/hrzlgnm/mdns-browser/issues/2708)) ([212be56](https://github.com/hrzlgnm/mdns-browser/commit/212be56e806078d7b7b816816a2955b4926bb7c8))


### Miscellaneous Chores

* bump on any commit so deps trigger releases ([#2702](https://github.com/hrzlgnm/mdns-browser/issues/2702)) ([0092573](https://github.com/hrzlgnm/mdns-browser/commit/00925734ad35e50ea79891f365b79ce0ecf48967))
* release dep updates via deps commit type ([#2706](https://github.com/hrzlgnm/mdns-browser/issues/2706)) ([5bc2491](https://github.com/hrzlgnm/mdns-browser/commit/5bc249140af77489a5b3dc565423bc55d86f5263))
* show all commit types in release notes ([#2709](https://github.com/hrzlgnm/mdns-browser/issues/2709)) ([58565f7](https://github.com/hrzlgnm/mdns-browser/commit/58565f7827d87b9d777eaabe538742dd7555333b))


### Code Refactoring

* open URLs and copy text via plugin JS APIs ([#2700](https://github.com/hrzlgnm/mdns-browser/issues/2700)) ([bbe73de](https://github.com/hrzlgnm/mdns-browser/commit/bbe73de1d28aaa11feda6ce06d30cabcd01f3413))

## [2.1.0](https://github.com/hrzlgnm/mdns-browser/compare/v2.0.1...v2.1.0) (2026-09-15)


### Features

* migrate updater to JS plugin frontends with manual check ([#2695](https://github.com/hrzlgnm/mdns-browser/issues/2695)) ([168e98d](https://github.com/hrzlgnm/mdns-browser/commit/168e98d420cc15b3c85f30a1fd675be16ef9ad2e))


### Bug Fixes

* show disabled state on checkboxes ([#2699](https://github.com/hrzlgnm/mdns-browser/issues/2699)) ([49fa0f9](https://github.com/hrzlgnm/mdns-browser/commit/49fa0f964b82d44acf2232cb7deb2176b0333395))

## [2.0.1](https://github.com/hrzlgnm/mdns-browser/compare/v2.0.0...v2.0.1) (2026-09-15)


### Bug Fixes

* make BackTop follow theme presets ([#2689](https://github.com/hrzlgnm/mdns-browser/issues/2689)) ([e61324d](https://github.com/hrzlgnm/mdns-browser/commit/e61324d4bc6cac402249e2c04323844be4b9ba11))
* raise AUR publish timeout so source builds fit ([#2693](https://github.com/hrzlgnm/mdns-browser/issues/2693)) ([1c915a7](https://github.com/hrzlgnm/mdns-browser/commit/1c915a746c6cd3c570fb5d5215a463dc483502f0))

## [2.0.0](https://github.com/hrzlgnm/mdns-browser/compare/v1.23.1...v2.0.0) (2026-09-14)


### ⚠ BREAKING CHANGES

* cut over to the SvelteKit frontend ([#2660](https://github.com/hrzlgnm/mdns-browser/issues/2660))

### Features

* add theme presets ported from zux ([#2679](https://github.com/hrzlgnm/mdns-browser/issues/2679)) ([f163a0d](https://github.com/hrzlgnm/mdns-browser/commit/f163a0d019d7befd114b81e86a1a7159a4fb53b0))
* add typed Tauri API layer and Svelte stores ([#2655](https://github.com/hrzlgnm/mdns-browser/issues/2655)) ([4dfb3c1](https://github.com/hrzlgnm/mdns-browser/commit/4dfb3c13cbe42460727cb5119715d2ec546fafb9))
* cut over to the SvelteKit frontend ([#2660](https://github.com/hrzlgnm/mdns-browser/issues/2660)) ([b6773b6](https://github.com/hrzlgnm/mdns-browser/commit/b6773b671cb5d7406931a22aef2ca64aa22a4c0d))
* generate frontend types from Rust via ts-rs ([#2654](https://github.com/hrzlgnm/mdns-browser/issues/2654)) ([6215abc](https://github.com/hrzlgnm/mdns-browser/commit/6215abc752c0abe1f8cffeb0710ebe8e6f69d793))
* port About component and updater flow to Svelte ([#2658](https://github.com/hrzlgnm/mdns-browser/issues/2658)) ([659f0a5](https://github.com/hrzlgnm/mdns-browser/commit/659f0a54ff7c49a0b5117a21c99dca01af5dcee6))
* port Browse, service cards and Main shell to Svelte ([#2659](https://github.com/hrzlgnm/mdns-browser/issues/2659)) ([4ae5c73](https://github.com/hrzlgnm/mdns-browser/commit/4ae5c738fcd553795cff6be8c8aa25308a2e0f46))
* port leaf UI components to Svelte ([#2656](https://github.com/hrzlgnm/mdns-browser/issues/2656)) ([02deb37](https://github.com/hrzlgnm/mdns-browser/commit/02deb3799d39c3652976b96c71d06b66dd06b3c9))
* port NetworkInterfaces and ProtocolFlags to Svelte ([#2657](https://github.com/hrzlgnm/mdns-browser/issues/2657)) ([639a740](https://github.com/hrzlgnm/mdns-browser/commit/639a7403c53a6dcf36ad94b21c824d7798946dd9))
* scaffold SvelteKit frontend side-by-side with Leptos ([#2653](https://github.com/hrzlgnm/mdns-browser/issues/2653)) ([6a1a903](https://github.com/hrzlgnm/mdns-browser/commit/6a1a903d30d4f34e46f56289f9525a78fcff692f))


### Bug Fixes

* **android:** restore committed launcher icons and copy step ([#2685](https://github.com/hrzlgnm/mdns-browser/issues/2685)) ([4ea4490](https://github.com/hrzlgnm/mdns-browser/commit/4ea449017c69270f3408638177d434c29df411d0))
* delay approval until GitHub registers the sync push ([#2678](https://github.com/hrzlgnm/mdns-browser/issues/2678)) ([4ba02ce](https://github.com/hrzlgnm/mdns-browser/commit/4ba02cef0f0c8ce34dbeb7a29ff97f5de5280ecc))
* **deps:** update rust crate clap to v4.6.7 ([#2671](https://github.com/hrzlgnm/mdns-browser/issues/2671)) ([53421b7](https://github.com/hrzlgnm/mdns-browser/commit/53421b7a3875fa1aef26a73097ec8d9fe06061aa))
* let release-please bump the models member version ([#2677](https://github.com/hrzlgnm/mdns-browser/issues/2677)) ([8770e41](https://github.com/hrzlgnm/mdns-browser/commit/8770e41e076bedb5a082964b6c36a88e6e711266))
* remove sync-push registration delay from release workflow ([#2683](https://github.com/hrzlgnm/mdns-browser/issues/2683)) ([215e0aa](https://github.com/hrzlgnm/mdns-browser/commit/215e0aa65bde9720f804735eba310026e1394925))
* retarget release-please to the frontend package with node strategy ([#2672](https://github.com/hrzlgnm/mdns-browser/issues/2672)) ([42bb1cc](https://github.com/hrzlgnm/mdns-browser/commit/42bb1ccc63679b603c772b7f2dc5339b3a4fe180))

## [1.23.1](https://github.com/hrzlgnm/mdns-browser/compare/v1.23.0...v1.23.1) (2026-09-13)


### Bug Fixes

* **deps:** update rust crate webkit2gtk-nvidia-quirk to v2.1.2 ([#2647](https://github.com/hrzlgnm/mdns-browser/issues/2647)) ([265d675](https://github.com/hrzlgnm/mdns-browser/commit/265d675cb7c1e5772c7263711b9de6de9d663f34))
* exclude removed lib crates from app release-please ([#2643](https://github.com/hrzlgnm/mdns-browser/issues/2643)) ([55a317a](https://github.com/hrzlgnm/mdns-browser/commit/55a317a8fa5872310c558477dbd5b12f4658da85))

## [1.23.0](https://github.com/hrzlgnm/mdns-browser/compare/v1.22.0...v1.23.0) (2026-09-13)


### Features

* manage app releases with release-please ([#2621](https://github.com/hrzlgnm/mdns-browser/issues/2621)) ([b64485a](https://github.com/hrzlgnm/mdns-browser/commit/b64485aaa65649249bb0286e8fd9b189bee4d875))
* release lib crates separately via release-please ([#2629](https://github.com/hrzlgnm/mdns-browser/issues/2629)) ([2db56c1](https://github.com/hrzlgnm/mdns-browser/commit/2db56c190dedcf7d9833bff517c1dce028d7110b))
* run release-please with GITHUB_TOKEN and auto-approved Release PRs ([#2626](https://github.com/hrzlgnm/mdns-browser/issues/2626)) ([0c66a37](https://github.com/hrzlgnm/mdns-browser/commit/0c66a3731d78b0d4e670e67b16b09646d2fb638e))


### Bug Fixes

* approve CI on the rust-strategy release branch ([#2637](https://github.com/hrzlgnm/mdns-browser/issues/2637)) ([800fc41](https://github.com/hrzlgnm/mdns-browser/commit/800fc41f1b91fc83bd456936f0ce3500b56e188c))
* **ci:** force tag creation for release-please drafts ([#2625](https://github.com/hrzlgnm/mdns-browser/issues/2625)) ([e8c2dd3](https://github.com/hrzlgnm/mdns-browser/commit/e8c2dd350cb77648cdc7e7dc31ac9bdc3de706ff))
* **ci:** run release-please with a PAT instead of GITHUB_TOKEN ([#2624](https://github.com/hrzlgnm/mdns-browser/issues/2624)) ([cd89719](https://github.com/hrzlgnm/mdns-browser/commit/cd8971906a984068a4dd12daee938e51499ee55f))
* let release-please own Cargo versions and lockfile ([#2634](https://github.com/hrzlgnm/mdns-browser/issues/2634)) ([e5565cd](https://github.com/hrzlgnm/mdns-browser/commit/e5565cdab72cc52170c5a0fbb971b612c9fc24f8))
* remove version-sync workaround from release actions and AUR ([#2635](https://github.com/hrzlgnm/mdns-browser/issues/2635)) ([d2ce132](https://github.com/hrzlgnm/mdns-browser/commit/d2ce1329f75d7d8d10dfc79829ea8ac0ccc0b01e))

## [Unreleased] [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.20.4...HEAD)

### Added

- Add JavaScript bindings for tauri-plugin-android-update ([#2591](https://github.com/hrzlgnm/mdns-browser/pull/2591))

### Changed

- Require Node.js 24 or newer for GitHub Actions ([#2583](https://github.com/hrzlgnm/mdns-browser/pull/2583))

- *(tauri-plugin-android-update)* Bump tauri-plugin-android-update to 0.2.0

### Dependencies

- *(deps)* Update hrzlgnm/actions action to v2.8.3 ([#2574](https://github.com/hrzlgnm/mdns-browser/pull/2574))

- *(deps)* Update hrzlgnm/actions action to v2.8.4 ([#2576](https://github.com/hrzlgnm/mdns-browser/pull/2576))

- *(deps)* Update hrzlgnm/actions action to v2.9.0 ([#2580](https://github.com/hrzlgnm/mdns-browser/pull/2580))

- *(deps)* Update archlinux:base-devel docker digest to 61f7de2 ([#2579](https://github.com/hrzlgnm/mdns-browser/pull/2579))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to d344e81 ([#2581](https://github.com/hrzlgnm/mdns-browser/pull/2581))

- *(deps)* Update actions/cache action to v6 ([#2584](https://github.com/hrzlgnm/mdns-browser/pull/2584))

- *(deps)* Update ubuntu:latest docker digest to 513c074 ([#2588](https://github.com/hrzlgnm/mdns-browser/pull/2588))

- *(deps)* Update actions/setup-java digest to de7274f ([#2587](https://github.com/hrzlgnm/mdns-browser/pull/2587))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 919e804 ([#2589](https://github.com/hrzlgnm/mdns-browser/pull/2589))

- *(deps)* Pin dependencies ([#2592](https://github.com/hrzlgnm/mdns-browser/pull/2592))

- *(deps)* Update actions/setup-node action to v7 ([#2593](https://github.com/hrzlgnm/mdns-browser/pull/2593))

- *(deps)* Update dependency cargo-nextest to v0.9.144 ([#2599](https://github.com/hrzlgnm/mdns-browser/pull/2599))

### Fixed

- Run npm publish from the package directory ([#2594](https://github.com/hrzlgnm/mdns-browser/pull/2594))

- Stage the npm release instead of publishing directly ([#2595](https://github.com/hrzlgnm/mdns-browser/pull/2595))

### Maintenance

- *(ci)* Add shared retry wrapper and use for downloads ([#2573](https://github.com/hrzlgnm/mdns-browser/pull/2573))

- *(ci)* Quote # in host-key validation case pattern ([#2575](https://github.com/hrzlgnm/mdns-browser/pull/2575))

- *(ci)* Use shared retry action from hrzlgnm/actions ([#2577](https://github.com/hrzlgnm/mdns-browser/pull/2577))

- *(ci)* Stop writing cargo-install caches on tag refs ([#2578](https://github.com/hrzlgnm/mdns-browser/pull/2578))

- *(ci)* Install cargo-edit in cache-tools workflow ([#2586](https://github.com/hrzlgnm/mdns-browser/pull/2586))

- *(ci)* Remove idle sccache from clippy job ([#2597](https://github.com/hrzlgnm/mdns-browser/pull/2597))

- *(ci)* Pin sccache binary to v0.17.0 ([#2598](https://github.com/hrzlgnm/mdns-browser/pull/2598))

## [1.20.4] - 2026-09-08 [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.20.3...v1.20.4)

### Dependencies

- *(deps)* Lock file maintenance ([#2568](https://github.com/hrzlgnm/mdns-browser/pull/2568))

- *(deps)* Update rust crate serde_with to v3.23.0 ([#2571](https://github.com/hrzlgnm/mdns-browser/pull/2571))

- *(deps)* Update rust crate mdns-sd to v0.21.3 ([#2570](https://github.com/hrzlgnm/mdns-browser/pull/2570))

- *(deps)* Lock file maintenance ([#2572](https://github.com/hrzlgnm/mdns-browser/pull/2572))

## [1.20.3] - 2026-09-05 [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.20.2...v1.20.3)

### Changed

- Make two-axis code review a mandatory gate ([#2561](https://github.com/hrzlgnm/mdns-browser/pull/2561))

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to 84cd9ef ([#2556](https://github.com/hrzlgnm/mdns-browser/pull/2556))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 9dd4489 ([#2558](https://github.com/hrzlgnm/mdns-browser/pull/2558))

- *(deps)* Update dependency git-cliff to v2.14.1 ([#2559](https://github.com/hrzlgnm/mdns-browser/pull/2559))

- *(deps)* Update hrzlgnm/actions action to v2.8.2 ([#2562](https://github.com/hrzlgnm/mdns-browser/pull/2562))

- *(deps)* Update dtolnay/rust-toolchain digest to 6bed076 ([#2564](https://github.com/hrzlgnm/mdns-browser/pull/2564))

- *(deps)* Update rust crate mdns-sd to v0.21.2 ([#2566](https://github.com/hrzlgnm/mdns-browser/pull/2566))

## [1.20.2] - 2026-08-31 [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.20.1...v1.20.2)

### Changed

- Mount .github for renovate validator ([#2555](https://github.com/hrzlgnm/mdns-browser/pull/2555))

### Dependencies

- *(deps)* Update rust crate tauri-plugin-log to v2.9.1 ([#2552](https://github.com/hrzlgnm/mdns-browser/pull/2552))

- *(deps)* Update rust crate tauri-plugin-clipboard-manager to v2.3.3 ([#2551](https://github.com/hrzlgnm/mdns-browser/pull/2551))

- *(deps)* Update rust crate tauri-plugin-updater to v2.11.0 ([#2554](https://github.com/hrzlgnm/mdns-browser/pull/2554))

- *(deps)* Update rust crate tauri-plugin-opener to v2.5.5 ([#2553](https://github.com/hrzlgnm/mdns-browser/pull/2553))

## [1.20.1] - 2026-08-31 [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.20.0...v1.20.1)

### Dependencies

- *(deps)* Update hrzlgnm/actions action to v2.8.0 ([#2544](https://github.com/hrzlgnm/mdns-browser/pull/2544))

- *(deps)* Update mikepenz/action-junit-report digest to a9170d5 ([#2543](https://github.com/hrzlgnm/mdns-browser/pull/2543))

- *(deps)* Update anchore/scan-action action to v7.4.2 ([#2545](https://github.com/hrzlgnm/mdns-browser/pull/2545))

- *(deps)* Update hrzlgnm/actions action to v2.8.1 ([#2546](https://github.com/hrzlgnm/mdns-browser/pull/2546))

- *(deps)* Lock file maintenance ([#2548](https://github.com/hrzlgnm/mdns-browser/pull/2548))

- *(deps)* Update rust crate mdns-sd to v0.21.1 ([#2550](https://github.com/hrzlgnm/mdns-browser/pull/2550))

## [1.20.0] - 2026-08-28 [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.19.0...v1.20.0)

### Added

- Gzip the SBOM workflow artifacts on publish ([#2527](https://github.com/hrzlgnm/mdns-browser/pull/2527))

- Trigger snap release after a release is published ([#2529](https://github.com/hrzlgnm/mdns-browser/pull/2529))

### Changed

- Add Snap Store badge and installation instructions ([#2528](https://github.com/hrzlgnm/mdns-browser/pull/2528))

- Improve AGENTS.md efficiency (dedup, prune, progressive disclosure) ([#2532](https://github.com/hrzlgnm/mdns-browser/pull/2532))

- Cleanup some unused files and ignore settings ([#2533](https://github.com/hrzlgnm/mdns-browser/pull/2533))

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to abe0f2e ([#2537](https://github.com/hrzlgnm/mdns-browser/pull/2537))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 191609e ([#2538](https://github.com/hrzlgnm/mdns-browser/pull/2538))

- *(deps)* Update hrzlgnm/actions action to v2.7.0 ([#2540](https://github.com/hrzlgnm/mdns-browser/pull/2540))

- *(deps)* Update anchore/scan-action action to v7.4.1 ([#2539](https://github.com/hrzlgnm/mdns-browser/pull/2539))

### Fixed

- Disable grype DB caching in sbom composite ([#2531](https://github.com/hrzlgnm/mdns-browser/pull/2531))

- Align SPDX identifiers with MIT LICENSE ([#2535](https://github.com/hrzlgnm/mdns-browser/pull/2535))

- Attest plain-binary provenance before bundle recompile ([#2536](https://github.com/hrzlgnm/mdns-browser/pull/2536))

- Publish gzipped SBOMs as release assets ([#2541](https://github.com/hrzlgnm/mdns-browser/pull/2541))

## [1.19.0] - 2026-08-25 [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.18.1...v1.19.0)

### Added

- Add env-var debug trace to webkit2gtk-nvidia-quirk ([#2524](https://github.com/hrzlgnm/mdns-browser/pull/2524))

### Changed

- Require two-axis code review before completion ([#2525](https://github.com/hrzlgnm/mdns-browser/pull/2525))

- *(webkit2gtk-nvidia-quirk)* Bump webkit2gtk-nvidia-quirk to 2.1.0

- Point README to webkit2gtk-nvidia-quirk tracing docs ([#2526](https://github.com/hrzlgnm/mdns-browser/pull/2526))

### Dependencies

- *(deps)* Update rust crate log to v0.4.34 ([#2515](https://github.com/hrzlgnm/mdns-browser/pull/2515))

- *(deps)* Lock file maintenance ([#2517](https://github.com/hrzlgnm/mdns-browser/pull/2517))

- *(deps)* Update archlinux:base-devel docker digest to 68bfc3b ([#2519](https://github.com/hrzlgnm/mdns-browser/pull/2519))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 3bb1a10 ([#2522](https://github.com/hrzlgnm/mdns-browser/pull/2522))

- *(deps)* Update actions/setup-java action to v6 ([#2520](https://github.com/hrzlgnm/mdns-browser/pull/2520))

### Fixed

- Disable coderabbit request changes workflow ([#2518](https://github.com/hrzlgnm/mdns-browser/pull/2518))

### Maintenance

- *(ci)* Drop unused tagName output from crate publish workflows ([#2512](https://github.com/hrzlgnm/mdns-browser/pull/2512))

- *(ci)* Harden crate-publish reusable workflow from review ([#2514](https://github.com/hrzlgnm/mdns-browser/pull/2514))

- Drop unneeded actions: write from release draft job ([#2523](https://github.com/hrzlgnm/mdns-browser/pull/2523))

## [1.18.1] - 2026-08-20 [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.18.0...v1.18.1)

### Added

- Add tauri-gh-android-update plugin crate ([#2489](https://github.com/hrzlgnm/mdns-browser/pull/2489))

### Changed

- *(webkit2gtk-nvidia-quirk)* Bump webkit2gtk-nvidia-quirk to 2.0.0

- Migrate mobile updater to tauri-gh-android-update plugin ([#2498](https://github.com/hrzlgnm/mdns-browser/pull/2498))

- Register updater commands as namespaced plugin commands ([#2500](https://github.com/hrzlgnm/mdns-browser/pull/2500))

- *(tauri-plugin-android-update)* Bump tauri-plugin-android-update to 0.1.1

- *(tauri-plugin-android-update)* Bump tauri-plugin-android-update to 0.1.2

### Dependencies

- *(deps)* Update ubuntu:latest docker digest to 4b92853 ([#2493](https://github.com/hrzlgnm/mdns-browser/pull/2493))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to ccf3ff2 ([#2495](https://github.com/hrzlgnm/mdns-browser/pull/2495))

- *(deps)* Update ubuntu:latest docker digest to 6df9e8d ([#2496](https://github.com/hrzlgnm/mdns-browser/pull/2496))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to b7ad4e1 ([#2497](https://github.com/hrzlgnm/mdns-browser/pull/2497))

- *(deps)* Update ubuntu:latest docker digest to 2260313 ([#2501](https://github.com/hrzlgnm/mdns-browser/pull/2501))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to ac1df04 ([#2503](https://github.com/hrzlgnm/mdns-browser/pull/2503))

### Fixed

- Route workflow run inputs and secrets via env ([#2505](https://github.com/hrzlgnm/mdns-browser/pull/2505))

- Regenerate stale permissions schema for tauri-plugin-android-update ([#2509](https://github.com/hrzlgnm/mdns-browser/pull/2509))

- *(tauri-plugin-android-update)* Render MIT-0 license badge correctly ([#2510](https://github.com/hrzlgnm/mdns-browser/pull/2510))

### Maintenance

- Add publish workflow for tauri-plugin-android-update crate ([#2504](https://github.com/hrzlgnm/mdns-browser/pull/2504))

## [1.18.0] - 2026-08-18 [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.17.0...v1.18.0)

### Added

- Make workaround diagnostic output opt-in (verbose arg) ([#2481](https://github.com/hrzlgnm/mdns-browser/pull/2481))

- Add opt-in verbosity flag for NVIDIA workarounds ([#2484](https://github.com/hrzlgnm/mdns-browser/pull/2484))

### Changed

- *(release)* Surface webkit2gtk-nvidia-quirk bump in changelog ([#2482](https://github.com/hrzlgnm/mdns-browser/pull/2482))

- Adopt Git/AI-attribution and engineering-judgment conventions from zux ([#2485](https://github.com/hrzlgnm/mdns-browser/pull/2485))

- Document vX.Y.Z release tag format in AGENTS.md ([#2486](https://github.com/hrzlgnm/mdns-browser/pull/2486))

### Fixed

- *(webkit2gtk-nvidia-quirk)* Disable WebKit DMABUF renderer on Hyprland ([#2480](https://github.com/hrzlgnm/mdns-browser/pull/2480))

### Maintenance

- *(ci)* Set up Rust toolchain before cargo-install git-cliff ([#2487](https://github.com/hrzlgnm/mdns-browser/pull/2487))

- *(ci)* Drop Void Linux release pipeline and packaging ([#2488](https://github.com/hrzlgnm/mdns-browser/pull/2488))

## [1.17.0] - 2026-08-17 [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.16.1...v1.17.0)

### Dependencies

- *(deps)* Lock file maintenance ([#2474](https://github.com/hrzlgnm/mdns-browser/pull/2474))

- *(deps)* Update archlinux:base-devel docker digest to 714acd1 ([#2477](https://github.com/hrzlgnm/mdns-browser/pull/2477))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 8eda1e6 ([#2478](https://github.com/hrzlgnm/mdns-browser/pull/2478))

### Fixed

- Publish unbundled macOS executable on release ([#2476](https://github.com/hrzlgnm/mdns-browser/pull/2476))

- Borderless on tiling Wayland, working buttons on non-tiling ([#2475](https://github.com/hrzlgnm/mdns-browser/pull/2475))

## [1.16.1] - 2026-08-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.16.0...v1.16.1)

### Changed

- Clarify cargo fmt covers formatting ([#2472](https://github.com/hrzlgnm/mdns-browser/pull/2472))

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 28b4f11 ([#2468](https://github.com/hrzlgnm/mdns-browser/pull/2468))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 2247606 ([#2469](https://github.com/hrzlgnm/mdns-browser/pull/2469))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to e03c7a7 ([#2470](https://github.com/hrzlgnm/mdns-browser/pull/2470))

### Fixed

- *(webkit2gtk-nvidia-quirk)* Scope explicit sync workaround to hyprland ([#2471](https://github.com/hrzlgnm/mdns-browser/pull/2471))

## [1.16.0] - 2026-08-13 [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.15.3...v1.16.0)

### Changed

- Document immutable releases ([#2455](https://github.com/hrzlgnm/mdns-browser/pull/2455))

- Adjust immutable releases wording ([#2456](https://github.com/hrzlgnm/mdns-browser/pull/2456))

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to ee205c2 ([#2458](https://github.com/hrzlgnm/mdns-browser/pull/2458))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 7060a98 ([#2460](https://github.com/hrzlgnm/mdns-browser/pull/2460))

- *(deps)* Update rust crate futures to v0.3.34 ([#2461](https://github.com/hrzlgnm/mdns-browser/pull/2461))

- *(deps)* Update rust crate mdns-sd to 0.21 ([#2462](https://github.com/hrzlgnm/mdns-browser/pull/2462))

- *(deps)* Update hrzlgnm/actions action to v2.6.0 ([#2465](https://github.com/hrzlgnm/mdns-browser/pull/2465))

### Maintenance

- Trigger bot PR workflow approval on pull_request to main ([#2459](https://github.com/hrzlgnm/mdns-browser/pull/2459))

- Approve bot PR workflow runs via reusable workflow ([#2464](https://github.com/hrzlgnm/mdns-browser/pull/2464))

## [1.15.3] - 2026-08-10 [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.15.2...v1.15.3)

### Changed

- Cross-link zux graph visualizer ([#2450](https://github.com/hrzlgnm/mdns-browser/pull/2450))

- Remove can_browse and network banner ([#2454](https://github.com/hrzlgnm/mdns-browser/pull/2454))

### Dependencies

- *(deps)* Update rust crate serde_with to v3.22.0 ([#2451](https://github.com/hrzlgnm/mdns-browser/pull/2451))

- *(deps)* Lock file maintenance ([#2452](https://github.com/hrzlgnm/mdns-browser/pull/2452))

## [1.15.2] - 2026-08-09 [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.15.1...v1.15.2)

### Changed

- Add FlatPak install method via FlatPark and version badge ([#2449](https://github.com/hrzlgnm/mdns-browser/pull/2449))

### Fixed

- *(webkit2gtk-nvidia-quirk)* Detect NVIDIA driver without /sys/module or XDG_SESSION_TYPE ([#2448](https://github.com/hrzlgnm/mdns-browser/pull/2448))

## [1.15.1] - 2026-08-08 [compare](https://github.com/hrzlgnm/mdns-browser/compare/v1.15.0...v1.15.1)

### Added

- *(aur)* Add local helper to test AUR packaging against latest release ([#2440](https://github.com/hrzlgnm/mdns-browser/pull/2440))

### Changed

- *(aur)* Remove local test script moving to dotfiles repo ([#2442](https://github.com/hrzlgnm/mdns-browser/pull/2442))

- Document AUR packaging tests ([#2443](https://github.com/hrzlgnm/mdns-browser/pull/2443))

- Replace tauri-plugin-http with a direct reqwest dependency ([#2444](https://github.com/hrzlgnm/mdns-browser/pull/2444))

### Dependencies

- *(deps)* Lock file maintenance ([#2435](https://github.com/hrzlgnm/mdns-browser/pull/2435))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to a767676 ([#2437](https://github.com/hrzlgnm/mdns-browser/pull/2437))

### Fixed

- *(release)* Order release notes sections consistently ([#2433](https://github.com/hrzlgnm/mdns-browser/pull/2433))

- *(aur)* Sync release version into Cargo and tauri config ([#2434](https://github.com/hrzlgnm/mdns-browser/pull/2434))

- Retry browse when mdns-sd command queue is full ([#2438](https://github.com/hrzlgnm/mdns-browser/pull/2438))

- *(aur)* Use correct build directory in aur source build ([#2439](https://github.com/hrzlgnm/mdns-browser/pull/2439))

### Maintenance

- *(ci)* Always sbom scan and cache db when run on main ([#2436](https://github.com/hrzlgnm/mdns-browser/pull/2436))

## [1.15.0] - 2026-08-08 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.14.1...v1.15.0)

### Added

- *(cliff)* Move CI-related commits into dedicated Maintenance group ([#2424](https://github.com/hrzlgnm/mdns-browser/pull/2424))

### Changed

- Don't duplicate license file in bundling ([#2420](https://github.com/hrzlgnm/mdns-browser/pull/2420))

- Update spelling error replacement ([#2427](https://github.com/hrzlgnm/mdns-browser/pull/2427))

### Dependencies

- *(deps)* Update rust crate clap to v4.6.6 ([#2413](https://github.com/hrzlgnm/mdns-browser/pull/2413))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 97562a8 ([#2423](https://github.com/hrzlgnm/mdns-browser/pull/2423))

- *(deps)* Update rust crate thiserror to v2.0.20 ([#2428](https://github.com/hrzlgnm/mdns-browser/pull/2428))

### Fixed

- Strip sha256: prefix from checksum ([#2415](https://github.com/hrzlgnm/mdns-browser/pull/2415))

- Strip duplicate (#NNN) PR refs in generated changelog ([#2430](https://github.com/hrzlgnm/mdns-browser/pull/2430))

- *(release)* Remove incorrect --tag flag from git-cliff changelog generation ([#2431](https://github.com/hrzlgnm/mdns-browser/pull/2431))

- *(release)* Escape [bot] brackets and link bot authors in release notes ([#2432](https://github.com/hrzlgnm/mdns-browser/pull/2432))

### Maintenance

- *(ci)* Auto-approve workflow runs of github-actions[bot] PRs ([#2417](https://github.com/hrzlgnm/mdns-browser/pull/2417))

- *(ci)* Remove stray lines causing github-script syntax error ([#2418](https://github.com/hrzlgnm/mdns-browser/pull/2418))

- *(ci)* Publish releases on tag push and switch to vX.Y.Z tags ([#2421](https://github.com/hrzlgnm/mdns-browser/pull/2421))

- *(ci)* Generate release notes using GitHub username (@hrzlgnm) ([#2422](https://github.com/hrzlgnm/mdns-browser/pull/2422))

- *(ci)* Resolve GitHub username from noreply email in release notes ([#2425](https://github.com/hrzlgnm/mdns-browser/pull/2425))

## [1.14.1] - 2026-08-06 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.14.0...mdns-browser-v1.14.1)

### Changed

- Add github-cli to AUR builder Dockerfile ([#2406](https://github.com/hrzlgnm/mdns-browser/pull/2406))

- Use GitHub API checksums for release assets ([#2405](https://github.com/hrzlgnm/mdns-browser/pull/2405))

- Update release workflow input description ([#2408](https://github.com/hrzlgnm/mdns-browser/pull/2408))

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to de0c834 ([#2407](https://github.com/hrzlgnm/mdns-browser/pull/2407))

- *(deps)* Update swatinem/rust-cache digest to 6323deb ([#2412](https://github.com/hrzlgnm/mdns-browser/pull/2412))

### Fixed

- Prevent mobile update prompts for older releases ([#2404](https://github.com/hrzlgnm/mdns-browser/pull/2404))

- Restore desktop download-and-install update label ([#2411](https://github.com/hrzlgnm/mdns-browser/pull/2411))

## [1.14.0] - 2026-08-05 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.13.4...mdns-browser-v1.14.0)

### Added

- Add selectable network interfaces ([#2403](https://github.com/hrzlgnm/mdns-browser/pull/2403))

### Dependencies

- *(deps)* Lock file maintenance ([#2387](https://github.com/hrzlgnm/mdns-browser/pull/2387))

- *(deps)* Update hrzlgnm/actions action to v2.5.5 ([#2389](https://github.com/hrzlgnm/mdns-browser/pull/2389))

- *(deps)* Update archlinux:base-devel docker digest to c1829f3 ([#2390](https://github.com/hrzlgnm/mdns-browser/pull/2390))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 2e59a58 ([#2391](https://github.com/hrzlgnm/mdns-browser/pull/2391))

- *(deps)* Update ubuntu:latest docker digest to 678c655 ([#2393](https://github.com/hrzlgnm/mdns-browser/pull/2393))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to d73d5ba ([#2394](https://github.com/hrzlgnm/mdns-browser/pull/2394))

- *(deps)* Update dependency cargo-nextest to v0.9.143 ([#2397](https://github.com/hrzlgnm/mdns-browser/pull/2397))

- *(deps)* Update actions/attest digest to 1e69f48 ([#2396](https://github.com/hrzlgnm/mdns-browser/pull/2396))

- *(deps)* Update dtolnay/rust-toolchain digest to 4360b52 ([#2399](https://github.com/hrzlgnm/mdns-browser/pull/2399))

- *(deps)* Update dorny/paths-filter action to v4.0.3 ([#2402](https://github.com/hrzlgnm/mdns-browser/pull/2402))

### Fixed

- Use github-actions[bot] identity for homebrew-tap commits ([#2385](https://github.com/hrzlgnm/mdns-browser/pull/2385))

## [1.13.4] - 2026-08-02 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.13.3...mdns-browser-v1.13.4)

### Fixed

- *(release)* Replace release-downloader with gh release download in asset checksums ([#2384](https://github.com/hrzlgnm/mdns-browser/pull/2384))

## [1.13.3] - 2026-08-02 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.13.2...mdns-browser-v1.13.3)

### Changed

- Configure git safe directory ([#2383](https://github.com/hrzlgnm/mdns-browser/pull/2383))

## [1.13.2] - 2026-08-02 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.13.1...mdns-browser-v1.13.2)

### Added

- Add gh to ubuntu-package-builder image ([#2381](https://github.com/hrzlgnm/mdns-browser/pull/2381))

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to a2788ba ([#2382](https://github.com/hrzlgnm/mdns-browser/pull/2382))

### Fixed

- *(release)* Use gh release download for source checksum in void workflow ([#2380](https://github.com/hrzlgnm/mdns-browser/pull/2380))

## [1.13.1] - 2026-08-02 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.13.0...mdns-browser-v1.13.1)

### Fixed

- *(release)* Replace draft input with publish in release-drafter config ([#2374](https://github.com/hrzlgnm/mdns-browser/pull/2374))

- *(release)* Replace draft input with publish and rename job ([#2377](https://github.com/hrzlgnm/mdns-browser/pull/2377))

- *(release)* Use gh release download for source tarball checksum in void workflow ([#2376](https://github.com/hrzlgnm/mdns-browser/pull/2376))

- *(release)* Set releaseDraft: true and add releaseName in desktop workflow ([#2375](https://github.com/hrzlgnm/mdns-browser/pull/2375))

## [1.13.0] - 2026-08-02 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.12.0...mdns-browser-v1.13.0)

### Added

- *(release)* Use immutable releases with draft workflow ([#2354](https://github.com/hrzlgnm/mdns-browser/pull/2354)) ([#2373](https://github.com/hrzlgnm/mdns-browser/pull/2373))

### Changed

- Update agent instructions ([#2362](https://github.com/hrzlgnm/mdns-browser/pull/2362))

- Tweak tauri config ([#2361](https://github.com/hrzlgnm/mdns-browser/pull/2361))

- Use github-actions bot for automated commits ([#2365](https://github.com/hrzlgnm/mdns-browser/pull/2365))

- Remove redundant android tauri config ([#2364](https://github.com/hrzlgnm/mdns-browser/pull/2364))

- Create changelog PR as verified github-actions bot ([#2368](https://github.com/hrzlgnm/mdns-browser/pull/2368))

- Include dependencies in changelog ([#2370](https://github.com/hrzlgnm/mdns-browser/pull/2370))

- Make the typos digest ignore pattern more broader ([#2372](https://github.com/hrzlgnm/mdns-browser/pull/2372))

## [1.12.0] - 2026-08-01 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.10.0...mdns-browser-v1.12.0)

### Added

- *(mobile)* Implement Android auto-update via tauri plugin ([#2355](https://github.com/hrzlgnm/mdns-browser/pull/2355))

### Changed

- Simplify mobile update to open release page in browser ([#2359](https://github.com/hrzlgnm/mdns-browser/pull/2359))

### Fixed

- *(aur)* Copy license from the new deb location ([#2356](https://github.com/hrzlgnm/mdns-browser/pull/2356))

### Maintenance

- *(ci)* Update NDK version to 29 ([#2358](https://github.com/hrzlgnm/mdns-browser/pull/2358))

## [1.10.0] - 2026-08-01 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.21...mdns-browser-v1.10.0)

### Added

- *(webkit2gtk-nvidia-quirk)* Skip wayland workaround when egl-wayland2 is active ([#2350](https://github.com/hrzlgnm/mdns-browser/pull/2350))

### Changed

- *(aur)* Clarify why we install a separate unbundled binary ([#2345](https://github.com/hrzlgnm/mdns-browser/pull/2345))

- *(rpm)* Add installation of the license to the rpm bundle ([#2343](https://github.com/hrzlgnm/mdns-browser/pull/2343))

- *(deb)* Install the copyright to the correct location ([#2344](https://github.com/hrzlgnm/mdns-browser/pull/2344))

- Create pull requests proactively after pushing commits ([#2351](https://github.com/hrzlgnm/mdns-browser/pull/2351))

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to 40d14ac ([#2327](https://github.com/hrzlgnm/mdns-browser/pull/2327))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 0f536db ([#2328](https://github.com/hrzlgnm/mdns-browser/pull/2328))

- *(deps)* Update hrzlgnm/actions action to v2.5.4 ([#2329](https://github.com/hrzlgnm/mdns-browser/pull/2329))

- *(deps)* Update release-drafter/release-drafter action to v7.7.0 ([#2332](https://github.com/hrzlgnm/mdns-browser/pull/2332))

- *(deps)* Update actions/setup-java digest to b6effb0 ([#2337](https://github.com/hrzlgnm/mdns-browser/pull/2337))

- *(deps)* Update actions/attest digest to 508db95 ([#2334](https://github.com/hrzlgnm/mdns-browser/pull/2334))

- *(deps)* Update mozilla-actions/sccache-action action to v0.0.11 ([#2331](https://github.com/hrzlgnm/mdns-browser/pull/2331))

- *(deps)* Update rust crate clap to v4.6.5 ([#2335](https://github.com/hrzlgnm/mdns-browser/pull/2335))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 59d65c3 ([#2346](https://github.com/hrzlgnm/mdns-browser/pull/2346))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 7463eb4 ([#2352](https://github.com/hrzlgnm/mdns-browser/pull/2352))

- *(deps)* Lock file maintenance ([#2353](https://github.com/hrzlgnm/mdns-browser/pull/2353))

### Maintenance

- *(ci)* Disable sccache for windows ([#2336](https://github.com/hrzlgnm/mdns-browser/pull/2336))

- *(ci)* Run changelog update on a nightly schedule ([#2349](https://github.com/hrzlgnm/mdns-browser/pull/2349))

## [1.9.21] - 2026-07-26 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.20...mdns-browser-v1.9.21)

### Changed

- Move changelog comparison links inline with version sections ([#2320](https://github.com/hrzlgnm/mdns-browser/pull/2320))

### Dependencies

- *(deps)* Update hrzlgnm/actions action to v2.4.0 ([#2322](https://github.com/hrzlgnm/mdns-browser/pull/2322))

- *(deps)* Update rust crate mdns-sd to v0.20.3 ([#2324](https://github.com/hrzlgnm/mdns-browser/pull/2324))

- *(deps)* Lock file maintenance ([#2326](https://github.com/hrzlgnm/mdns-browser/pull/2326))

## [1.9.20] - 2026-07-26 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.19...mdns-browser-v1.9.20)

### Added

- Replace generate_changelog.py with git-cliff ([#2311](https://github.com/hrzlgnm/mdns-browser/pull/2311))

- Add workflow to keep Unreleased changelog sections up to date ([#2312](https://github.com/hrzlgnm/mdns-browser/pull/2312))

### Changed

- Add CHANGELOG.md with automated maintenance ([#2308](https://github.com/hrzlgnm/mdns-browser/pull/2308))

- Add GH_TOKEN to changelog generation steps in workflow ([#2310](https://github.com/hrzlgnm/mdns-browser/pull/2310))

- Include changelog in packaging configurations ([#2314](https://github.com/hrzlgnm/mdns-browser/pull/2314))

- Ignore update changelog PRs in release-drafter ([#2316](https://github.com/hrzlgnm/mdns-browser/pull/2316))

### Dependencies

- *(deps)* Update rust crate futures to v0.3.33 ([#2296](https://github.com/hrzlgnm/mdns-browser/pull/2296))

- *(deps)* Update rust crate thiserror to v2.0.19 ([#2298](https://github.com/hrzlgnm/mdns-browser/pull/2298))

- *(deps)* Update rust crate serde to v1.0.229 ([#2297](https://github.com/hrzlgnm/mdns-browser/pull/2297))

- *(deps)* Update release-drafter/release-drafter action to v7.6.0 ([#2299](https://github.com/hrzlgnm/mdns-browser/pull/2299))

- *(deps)* Update rust crate serde_json to v1.0.151 ([#2300](https://github.com/hrzlgnm/mdns-browser/pull/2300))

- *(deps)* Update archlinux:base-devel docker digest to 412efeb ([#2302](https://github.com/hrzlgnm/mdns-browser/pull/2302))

- *(deps)* Update actions/checkout digest to 3d3c42e ([#2301](https://github.com/hrzlgnm/mdns-browser/pull/2301))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to e5ae39e ([#2303](https://github.com/hrzlgnm/mdns-browser/pull/2303))

- *(deps)* Update rust crate clap to v4.6.3 ([#2304](https://github.com/hrzlgnm/mdns-browser/pull/2304))

- *(deps)* Update rust crate tokio to v1.53.1 ([#2305](https://github.com/hrzlgnm/mdns-browser/pull/2305))

- *(deps)* Update actions/labeler action to v7 ([#2306](https://github.com/hrzlgnm/mdns-browser/pull/2306))

- *(deps)* Update hrzlgnm/actions action to v2.3.1 ([#2307](https://github.com/hrzlgnm/mdns-browser/pull/2307))

- *(deps)* Update actions/setup-python action to v7 ([#2309](https://github.com/hrzlgnm/mdns-browser/pull/2309))

## [1.9.19] - 2026-07-17 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.18...mdns-browser-v1.9.19)

### Dependencies

- *(deps)* Lock file maintenance ([#2295](https://github.com/hrzlgnm/mdns-browser/pull/2295))

## [1.9.18] - 2026-07-17 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.17...mdns-browser-v1.9.18)

### Dependencies

- *(deps)* Update dependency cargo-edit to v0.13.12 ([#2278](https://github.com/hrzlgnm/mdns-browser/pull/2278))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 66b197b ([#2279](https://github.com/hrzlgnm/mdns-browser/pull/2279))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to de9a928 ([#2280](https://github.com/hrzlgnm/mdns-browser/pull/2280))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to ee2735a ([#2281](https://github.com/hrzlgnm/mdns-browser/pull/2281))

- *(deps)* Update rust crate console_log to v1.1.0 ([#2282](https://github.com/hrzlgnm/mdns-browser/pull/2282))

- *(deps)* Update dependency cargo-edit to v0.13.13 ([#2283](https://github.com/hrzlgnm/mdns-browser/pull/2283))

- *(deps)* Update rust crate clap to v4.6.2 ([#2284](https://github.com/hrzlgnm/mdns-browser/pull/2284))

- *(deps)* Update ubuntu:latest docker digest to 651ba3f ([#2285](https://github.com/hrzlgnm/mdns-browser/pull/2285))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to ee6b730 ([#2286](https://github.com/hrzlgnm/mdns-browser/pull/2286))

- *(deps)* Update rust crate tokio to v1.52.4 ([#2287](https://github.com/hrzlgnm/mdns-browser/pull/2287))

- *(deps)* Update actions/setup-java digest to 03ad4de ([#2289](https://github.com/hrzlgnm/mdns-browser/pull/2289))

- *(deps)* Update actions/attest digest to f7c74d2 ([#2288](https://github.com/hrzlgnm/mdns-browser/pull/2288))

- *(deps)* Update ubuntu:latest docker digest to 3131b4c ([#2291](https://github.com/hrzlgnm/mdns-browser/pull/2291))

- *(deps)* Update dtolnay/rust-toolchain digest to 4cda84d ([#2290](https://github.com/hrzlgnm/mdns-browser/pull/2290))

- *(deps)* Update rust crate mdns-sd to v0.20.2 ([#2292](https://github.com/hrzlgnm/mdns-browser/pull/2292))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to d4a3e88 ([#2293](https://github.com/hrzlgnm/mdns-browser/pull/2293))

- *(deps)* Update rust crate tokio to v1.53.0 ([#2294](https://github.com/hrzlgnm/mdns-browser/pull/2294))

## [1.9.16] - 2026-07-14 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.15...mdns-browser-v1.9.16)

### Added

- Add daily retry workflow for failed CI on PRs ([#2264](https://github.com/hrzlgnm/mdns-browser/pull/2264))

- Use retry-failed-ci reusable workflow ([#2271](https://github.com/hrzlgnm/mdns-browser/pull/2271))

### Changed

- Add shell: bash instruction to workflow guidelines in AGENTS.md ([#2257](https://github.com/hrzlgnm/mdns-browser/pull/2257))

- Apply clippy fixes ([#2268](https://github.com/hrzlgnm/mdns-browser/pull/2268))

- Update workflow name to reflect the actual purpose ([#2277](https://github.com/hrzlgnm/mdns-browser/pull/2277))

### Dependencies

- *(deps)* Update dependency cargo-nextest to v0.9.140 ([#2258](https://github.com/hrzlgnm/mdns-browser/pull/2258))

- *(deps)* Lock file maintenance ([#2259](https://github.com/hrzlgnm/mdns-browser/pull/2259))

- *(deps)* Update archlinux:base-devel docker digest to b21289e ([#2260](https://github.com/hrzlgnm/mdns-browser/pull/2260))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 6258dc8 ([#2261](https://github.com/hrzlgnm/mdns-browser/pull/2261))

- *(deps)* Update actions/setup-java digest to 0f481fc ([#2262](https://github.com/hrzlgnm/mdns-browser/pull/2262))

- *(deps)* Update actions/labeler action to v6.2.0 ([#2263](https://github.com/hrzlgnm/mdns-browser/pull/2263))

- *(deps)* Lock file maintenance ([#2266](https://github.com/hrzlgnm/mdns-browser/pull/2266))

- *(deps)* Update archlinux:base-devel docker digest to 212b1e5 ([#2270](https://github.com/hrzlgnm/mdns-browser/pull/2270))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 00160eb ([#2272](https://github.com/hrzlgnm/mdns-browser/pull/2272))

- *(deps)* Update softprops/action-gh-release digest to 3d0d988 ([#2269](https://github.com/hrzlgnm/mdns-browser/pull/2269))

- *(deps)* Update hrzlgnm/actions action to v2.2.0 ([#2273](https://github.com/hrzlgnm/mdns-browser/pull/2273))

- *(deps)* Update rust crate tauri-plugin-log to v2.9.0 ([#2274](https://github.com/hrzlgnm/mdns-browser/pull/2274))

- *(deps)* Update hrzlgnm/actions action to v2.3.0 ([#2276](https://github.com/hrzlgnm/mdns-browser/pull/2276))

### Fixed

- Pass branch/number to jq via environment variables ([#2265](https://github.com/hrzlgnm/mdns-browser/pull/2265))

- Only rerun failed jobs ([#2267](https://github.com/hrzlgnm/mdns-browser/pull/2267))

- Migrate release-drafter to new category syntax ([#2275](https://github.com/hrzlgnm/mdns-browser/pull/2275))

## [1.9.15] - 2026-07-05 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.14...mdns-browser-v1.9.15)

### Fixed

- Add shell: bash to get current release body step for Windows compatibility ([#2256](https://github.com/hrzlgnm/mdns-browser/pull/2256))

## [1.9.14] - 2026-07-05 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.13...mdns-browser-v1.9.14)

### Fixed

- Use curl instead of gh for fetching release body

## [1.9.13] - 2026-07-05 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.12...mdns-browser-v1.9.13)

### Fixed

- Preserve release notes from release-drafter when tauri-action uploads artifacts ([#2253](https://github.com/hrzlgnm/mdns-browser/pull/2253))

## [1.9.12] - 2026-07-05 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.11...mdns-browser-v1.9.12)

### Dependencies

- *(deps)* Update rust crate mdns-sd to v0.20.1 ([#2235](https://github.com/hrzlgnm/mdns-browser/pull/2235))

- *(deps)* Lock file maintenance ([#2236](https://github.com/hrzlgnm/mdns-browser/pull/2236))

- *(deps)* Update dependency tauri-cli to v2.11.4 ([#2237](https://github.com/hrzlgnm/mdns-browser/pull/2237))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 4913e93 ([#2238](https://github.com/hrzlgnm/mdns-browser/pull/2238))

- *(deps)* Update dependency cargo-auditable to v0.7.5 ([#2239](https://github.com/hrzlgnm/mdns-browser/pull/2239))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 9899634 ([#2240](https://github.com/hrzlgnm/mdns-browser/pull/2240))

- *(deps)* Lock file maintenance ([#2241](https://github.com/hrzlgnm/mdns-browser/pull/2241))

- *(deps)* Update tauri-apps/tauri-action action to v1 ([#2242](https://github.com/hrzlgnm/mdns-browser/pull/2242))

- *(deps)* Update archlinux:base-devel docker digest to 5fb487a ([#2243](https://github.com/hrzlgnm/mdns-browser/pull/2243))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 6b22aa4 ([#2244](https://github.com/hrzlgnm/mdns-browser/pull/2244))

- *(deps)* Update dtolnay/rust-toolchain digest to 4be7066 ([#2245](https://github.com/hrzlgnm/mdns-browser/pull/2245))

- *(deps)* Update rust crate tauri to v2.11.4 ([#2246](https://github.com/hrzlgnm/mdns-browser/pull/2246))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 4fe0986 ([#2247](https://github.com/hrzlgnm/mdns-browser/pull/2247))

- *(deps)* Update rust crate tauri to v2.11.5 ([#2248](https://github.com/hrzlgnm/mdns-browser/pull/2248))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 21ce90d ([#2249](https://github.com/hrzlgnm/mdns-browser/pull/2249))

- *(deps)* Update ubuntu:latest docker digest to b7f4819 ([#2250](https://github.com/hrzlgnm/mdns-browser/pull/2250))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 75d0b43 ([#2251](https://github.com/hrzlgnm/mdns-browser/pull/2251))

- *(deps)* Update dorny/paths-filter action to v4.0.2 ([#2252](https://github.com/hrzlgnm/mdns-browser/pull/2252))

## [1.9.11] - 2026-06-26 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.10...mdns-browser-v1.9.11)

### Dependencies

- *(deps)* Update actions/checkout action to v7 ([#2217](https://github.com/hrzlgnm/mdns-browser/pull/2217))

- *(deps)* Update ubuntu:latest docker digest to e153663 ([#2218](https://github.com/hrzlgnm/mdns-browser/pull/2218))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to d4b31d2 ([#2219](https://github.com/hrzlgnm/mdns-browser/pull/2219))

- *(deps)* Update softprops/action-gh-release digest to 718ea10 ([#2220](https://github.com/hrzlgnm/mdns-browser/pull/2220))

- *(deps)* Update ubuntu:latest docker digest to 53958ec ([#2221](https://github.com/hrzlgnm/mdns-browser/pull/2221))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 5365f02 ([#2222](https://github.com/hrzlgnm/mdns-browser/pull/2222))

- *(deps)* Update mikepenz/action-junit-report digest to d9f48fc ([#2223](https://github.com/hrzlgnm/mdns-browser/pull/2223))

- *(deps)* Update rust crate log to v0.4.33 ([#2224](https://github.com/hrzlgnm/mdns-browser/pull/2224))

- *(deps)* Update dependency cargo-nextest to v0.9.138 ([#2225](https://github.com/hrzlgnm/mdns-browser/pull/2225))

- *(deps)* Lock file maintenance ([#2226](https://github.com/hrzlgnm/mdns-browser/pull/2226))

- *(deps)* Update archlinux:base-devel docker digest to cf028ae ([#2227](https://github.com/hrzlgnm/mdns-browser/pull/2227))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to cce7644 ([#2228](https://github.com/hrzlgnm/mdns-browser/pull/2228))

- *(deps)* Update release-drafter/release-drafter action to v7.5.0 ([#2229](https://github.com/hrzlgnm/mdns-browser/pull/2229))

- *(deps)* Update rust crate leptos to v0.8.20 ([#2230](https://github.com/hrzlgnm/mdns-browser/pull/2230))

- *(deps)* Update release-drafter/release-drafter action to v7.5.1 ([#2232](https://github.com/hrzlgnm/mdns-browser/pull/2232))

- *(deps)* Update actions/setup-java digest to 1bcf9fb ([#2231](https://github.com/hrzlgnm/mdns-browser/pull/2231))

- *(deps)* Update actions/attest digest to a1948c3 ([#2233](https://github.com/hrzlgnm/mdns-browser/pull/2233))

- *(deps)* Lock file maintenance ([#2234](https://github.com/hrzlgnm/mdns-browser/pull/2234))

## [1.9.10] - 2026-06-18 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.9...mdns-browser-v1.9.10)

### Dependencies

- *(deps)* Update hrzlgnm/actions action to v2.1.6 ([#2201](https://github.com/hrzlgnm/mdns-browser/pull/2201))

- *(deps)* Lock file maintenance ([#2202](https://github.com/hrzlgnm/mdns-browser/pull/2202))

- *(deps)* Update archlinux:base-devel docker digest to dd60dfc ([#2203](https://github.com/hrzlgnm/mdns-browser/pull/2203))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to d73dfab ([#2204](https://github.com/hrzlgnm/mdns-browser/pull/2204))

- *(deps)* Lock file maintenance ([#2205](https://github.com/hrzlgnm/mdns-browser/pull/2205))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 40985c0 ([#2206](https://github.com/hrzlgnm/mdns-browser/pull/2206))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to e8cdbc0 ([#2207](https://github.com/hrzlgnm/mdns-browser/pull/2207))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 2d973b5 ([#2208](https://github.com/hrzlgnm/mdns-browser/pull/2208))

- *(deps)* Update archlinux:base-devel docker digest to 0cf5eb7 ([#2209](https://github.com/hrzlgnm/mdns-browser/pull/2209))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 5011ed4 ([#2210](https://github.com/hrzlgnm/mdns-browser/pull/2210))

- *(deps)* Update release-drafter/release-drafter action to v7.4.0 ([#2211](https://github.com/hrzlgnm/mdns-browser/pull/2211))

- *(deps)* Update actions/setup-java digest to ad2b381 ([#2212](https://github.com/hrzlgnm/mdns-browser/pull/2212))

- *(deps)* Update rust crate tauri to v2.11.3 ([#2214](https://github.com/hrzlgnm/mdns-browser/pull/2214))

- *(deps)* Update dependency tauri-cli to v2.11.3 ([#2213](https://github.com/hrzlgnm/mdns-browser/pull/2213))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 18bd5b1 ([#2215](https://github.com/hrzlgnm/mdns-browser/pull/2215))

- *(deps)* Lock file maintenance ([#2216](https://github.com/hrzlgnm/mdns-browser/pull/2216))

## [1.9.9] - 2026-06-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.8...mdns-browser-v1.9.9)

### Changed

- Update AUR builder Docker image to use libsoup3 ([#2197](https://github.com/hrzlgnm/mdns-browser/pull/2197))

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to 6db772f ([#2178](https://github.com/hrzlgnm/mdns-browser/pull/2178))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to b50db3b ([#2179](https://github.com/hrzlgnm/mdns-browser/pull/2179))

- *(deps)* Update rust crate serde_json to v1.0.150 ([#2180](https://github.com/hrzlgnm/mdns-browser/pull/2180))

- *(deps)* Update hrzlgnm/actions action to v2.1.4 ([#2181](https://github.com/hrzlgnm/mdns-browser/pull/2181))

- *(deps)* Update rust crate log to v0.4.30 ([#2182](https://github.com/hrzlgnm/mdns-browser/pull/2182))

- *(deps)* Update rust crate mdns-sd to 0.20 ([#2183](https://github.com/hrzlgnm/mdns-browser/pull/2183))

- *(deps)* Update release-drafter/release-drafter action to v7.3.1 ([#2184](https://github.com/hrzlgnm/mdns-browser/pull/2184))

- *(deps)* Update archlinux:base-devel docker digest to 2507482 ([#2185](https://github.com/hrzlgnm/mdns-browser/pull/2185))

- *(deps)* Update dependency cargo-nextest to v0.9.137 ([#2186](https://github.com/hrzlgnm/mdns-browser/pull/2186))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to c326515 ([#2187](https://github.com/hrzlgnm/mdns-browser/pull/2187))

- *(deps)* Update dependency cargo-edit to v0.13.11 ([#2188](https://github.com/hrzlgnm/mdns-browser/pull/2188))

- *(deps)* Update hrzlgnm/actions action to v2.1.5 ([#2189](https://github.com/hrzlgnm/mdns-browser/pull/2189))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 1a429bd ([#2190](https://github.com/hrzlgnm/mdns-browser/pull/2190))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to fa3fba2 ([#2191](https://github.com/hrzlgnm/mdns-browser/pull/2191))

- *(deps)* Update rust crate log to v0.4.31 ([#2193](https://github.com/hrzlgnm/mdns-browser/pull/2193))

- *(deps)* Update actions/checkout digest to df4cb1c ([#2194](https://github.com/hrzlgnm/mdns-browser/pull/2194))

- *(deps)* Update rust crate log to v0.4.32 ([#2195](https://github.com/hrzlgnm/mdns-browser/pull/2195))

- *(deps)* Update rust crate chrono to v0.4.45 ([#2196](https://github.com/hrzlgnm/mdns-browser/pull/2196))

- *(deps)* Update archlinux:base-devel docker digest to c84ad63 ([#2192](https://github.com/hrzlgnm/mdns-browser/pull/2192))

- *(deps)* Lock file maintenance ([#2198](https://github.com/hrzlgnm/mdns-browser/pull/2198))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 4dea06f ([#2199](https://github.com/hrzlgnm/mdns-browser/pull/2199))

- *(deps)* Update rust crate serde_with to v3.21.0 ([#2200](https://github.com/hrzlgnm/mdns-browser/pull/2200))

## [1.9.8] - 2026-05-18 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.7...mdns-browser-v1.9.8)

### Changed

- Update msrv to 1.90 ([#2163](https://github.com/hrzlgnm/mdns-browser/pull/2163))

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 88792fc ([#2160](https://github.com/hrzlgnm/mdns-browser/pull/2160))

- *(deps)* Update release-drafter/release-drafter action to v7.3.0 ([#2161](https://github.com/hrzlgnm/mdns-browser/pull/2161))

- *(deps)* Update rust crate tokio to v1.52.3 ([#2162](https://github.com/hrzlgnm/mdns-browser/pull/2162))

- *(deps)* Update rust crate serde_with to v3.20.0 ([#2164](https://github.com/hrzlgnm/mdns-browser/pull/2164))

- *(deps)* Lock file maintenance ([#2165](https://github.com/hrzlgnm/mdns-browser/pull/2165))

- *(deps)* Update archlinux:base-devel docker digest to 6ec1f50 ([#2166](https://github.com/hrzlgnm/mdns-browser/pull/2166))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 4becbbb ([#2167](https://github.com/hrzlgnm/mdns-browser/pull/2167))

- *(deps)* Update dependency cargo-nextest to v0.9.135 ([#2168](https://github.com/hrzlgnm/mdns-browser/pull/2168))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 4e372d5 ([#2169](https://github.com/hrzlgnm/mdns-browser/pull/2169))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to b367006 ([#2170](https://github.com/hrzlgnm/mdns-browser/pull/2170))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to f47cd7e ([#2171](https://github.com/hrzlgnm/mdns-browser/pull/2171))

- *(deps)* Update tauri monorepo ([#2172](https://github.com/hrzlgnm/mdns-browser/pull/2172))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to a8ca1b3 ([#2173](https://github.com/hrzlgnm/mdns-browser/pull/2173))

- *(deps)* Update dependency cargo-nextest to v0.9.136 ([#2174](https://github.com/hrzlgnm/mdns-browser/pull/2174))

- *(deps)* Update mikepenz/action-junit-report digest to 3a81627 ([#2175](https://github.com/hrzlgnm/mdns-browser/pull/2175))

- *(deps)* Update rust crate mdns-sd to v0.19.2 ([#2176](https://github.com/hrzlgnm/mdns-browser/pull/2176))

- *(deps)* Lock file maintenance ([#2177](https://github.com/hrzlgnm/mdns-browser/pull/2177))

## [1.9.7] - 2026-05-08 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.6...mdns-browser-v1.9.7)

### Dependencies

- *(deps)* Lock file maintenance ([#2158](https://github.com/hrzlgnm/mdns-browser/pull/2158))

- *(deps)* Update archlinux:base-devel docker digest to fdff15f ([#2159](https://github.com/hrzlgnm/mdns-browser/pull/2159))

### Fixed

- Specify repo for gh release download in homebrew workflow ([#2157](https://github.com/hrzlgnm/mdns-browser/pull/2157))

## [1.9.6] - 2026-05-06 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.5...mdns-browser-v1.9.6)

### Added

- Add Homebrew tap support ([#2154](https://github.com/hrzlgnm/mdns-browser/pull/2154))

### Dependencies

- *(deps)* Update ubuntu:latest docker digest to f3d2860 ([#2149](https://github.com/hrzlgnm/mdns-browser/pull/2149))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 6dba25f ([#2150](https://github.com/hrzlgnm/mdns-browser/pull/2150))

- *(deps)* Update actions/labeler action to v6.1.0 ([#2151](https://github.com/hrzlgnm/mdns-browser/pull/2151))

- *(deps)* Update tauri monorepo ([#2152](https://github.com/hrzlgnm/mdns-browser/pull/2152))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 1f662ea ([#2153](https://github.com/hrzlgnm/mdns-browser/pull/2153))

### Fixed

- Address review comments missed from #2154 ([#2154](https://github.com/hrzlgnm/mdns-browser/pull/2154)) ([#2155](https://github.com/hrzlgnm/mdns-browser/pull/2155))

## [1.9.5] - 2026-05-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.4...mdns-browser-v1.9.5)

### Dependencies

- *(deps)* Lock file maintenance ([#2146](https://github.com/hrzlgnm/mdns-browser/pull/2146))

- *(deps)* Update rust crate tokio to v1.52.2 ([#2147](https://github.com/hrzlgnm/mdns-browser/pull/2147))

- *(deps)* Lock file maintenance ([#2148](https://github.com/hrzlgnm/mdns-browser/pull/2148))

## [1.9.4] - 2026-05-03 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.3...mdns-browser-v1.9.4)

### Dependencies

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 7df0a47 ([#2142](https://github.com/hrzlgnm/mdns-browser/pull/2142))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to f89af55 ([#2143](https://github.com/hrzlgnm/mdns-browser/pull/2143))

- *(deps)* Update rust crate tauri-plugin-opener to v2.5.4 ([#2144](https://github.com/hrzlgnm/mdns-browser/pull/2144))

- *(deps)* Update rust crate serde_with to v3.19.0 ([#2145](https://github.com/hrzlgnm/mdns-browser/pull/2145))

## [1.9.3] - 2026-04-30 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.2...mdns-browser-v1.9.3)

### Dependencies

- *(deps)* Lock file maintenance ([#2135](https://github.com/hrzlgnm/mdns-browser/pull/2135))

- *(deps)* Update hrzlgnm/actions action to v2.1.2 ([#2136](https://github.com/hrzlgnm/mdns-browser/pull/2136))

- *(deps)* Update release-drafter/release-drafter action to v7.2.1 ([#2137](https://github.com/hrzlgnm/mdns-browser/pull/2137))

- *(deps)* Update hrzlgnm/actions action to v2.1.3 ([#2138](https://github.com/hrzlgnm/mdns-browser/pull/2138))

- *(deps)* Update tauri monorepo ([#2139](https://github.com/hrzlgnm/mdns-browser/pull/2139))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 24a5bf9 ([#2140](https://github.com/hrzlgnm/mdns-browser/pull/2140))

- *(deps)* Lock file maintenance ([#2141](https://github.com/hrzlgnm/mdns-browser/pull/2141))

## [1.9.2] - 2026-04-24 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.1...mdns-browser-v1.9.2)

### Dependencies

- *(deps)* Update robinraju/release-downloader action to v1.13 ([#2130](https://github.com/hrzlgnm/mdns-browser/pull/2130))

- *(deps)* Update archlinux:base-devel docker digest to f15064b ([#2131](https://github.com/hrzlgnm/mdns-browser/pull/2131))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to aa2b8b5 ([#2132](https://github.com/hrzlgnm/mdns-browser/pull/2132))

- *(deps)* Update mozilla-actions/sccache-action action to v0.0.10 ([#2133](https://github.com/hrzlgnm/mdns-browser/pull/2133))

- *(deps)* Lock file maintenance ([#2134](https://github.com/hrzlgnm/mdns-browser/pull/2134))

## [1.9.1] - 2026-04-20 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.9.0...mdns-browser-v1.9.1)

### Dependencies

- *(deps)* Update dependency cargo-edit to v0.13.10 ([#2127](https://github.com/hrzlgnm/mdns-browser/pull/2127))

- *(deps)* Lock file maintenance ([#2128](https://github.com/hrzlgnm/mdns-browser/pull/2128))

- *(deps)* Update rust crate mdns-sd to v0.19.1 ([#2129](https://github.com/hrzlgnm/mdns-browser/pull/2129))

## [1.9.0] - 2026-04-17 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.8.4...mdns-browser-v1.9.0)

### Added

- Add --no-nvidia-workaround CLI option to disable all NVIDIA workarounds ([#2126](https://github.com/hrzlgnm/mdns-browser/pull/2126))

### Changed

- Simplify ResolvedServiceItem by deriving memos from single try_get ([#2122](https://github.com/hrzlgnm/mdns-browser/pull/2122))

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to c528201 ([#2118](https://github.com/hrzlgnm/mdns-browser/pull/2118))

- *(deps)* Update ubuntu:latest docker digest to c4a8d55 ([#2119](https://github.com/hrzlgnm/mdns-browser/pull/2119))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 9380162 ([#2120](https://github.com/hrzlgnm/mdns-browser/pull/2120))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to ec6faf0 ([#2121](https://github.com/hrzlgnm/mdns-browser/pull/2121))

- *(deps)* Update rust crate leptos to v0.8.19 ([#2123](https://github.com/hrzlgnm/mdns-browser/pull/2123))

- *(deps)* Update rust crate tokio to v1.52.1 ([#2124](https://github.com/hrzlgnm/mdns-browser/pull/2124))

### Fixed

- Resolve variable shadowing and replace Memo with Signal::derive ([#2125](https://github.com/hrzlgnm/mdns-browser/pull/2125))

## [1.8.4] - 2026-04-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.8.3...mdns-browser-v1.8.4)

### Dependencies

- *(deps)* Update rust crate tokio to v1.52.0 ([#2108](https://github.com/hrzlgnm/mdns-browser/pull/2108))

- *(deps)* Update dependency cargo-nextest to v0.9.133 ([#2109](https://github.com/hrzlgnm/mdns-browser/pull/2109))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 75337d6 ([#2110](https://github.com/hrzlgnm/mdns-browser/pull/2110))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 7d70f2d ([#2111](https://github.com/hrzlgnm/mdns-browser/pull/2111))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to d2ccc41 ([#2112](https://github.com/hrzlgnm/mdns-browser/pull/2112))

- *(deps)* Update rust crate clap to v4.6.1 ([#2115](https://github.com/hrzlgnm/mdns-browser/pull/2115))

- *(deps)* Lock file maintenance ([#2116](https://github.com/hrzlgnm/mdns-browser/pull/2116))

### Fixed

- Handle disposal gracefully in ResolvedServiceItem component ([#2113](https://github.com/hrzlgnm/mdns-browser/pull/2113))

## [1.8.3] - 2026-04-14 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.8.2...mdns-browser-v1.8.3)

### Changed

- Switch to actionlint from hrzlgnm/actions ([#2097](https://github.com/hrzlgnm/mdns-browser/pull/2097))

- Add instructions how to validate renovate config ([#2099](https://github.com/hrzlgnm/mdns-browser/pull/2099))

### Dependencies

- *(deps)* Update rust crate tokio to v1.51.1 ([#2086](https://github.com/hrzlgnm/mdns-browser/pull/2086))

- *(deps)* Lock file maintenance ([#2087](https://github.com/hrzlgnm/mdns-browser/pull/2087))

- *(deps)* Update release-drafter/release-drafter action to v7.2.0 ([#2089](https://github.com/hrzlgnm/mdns-browser/pull/2089))

- *(deps)* Update actions/github-script action to v9 ([#2090](https://github.com/hrzlgnm/mdns-browser/pull/2090))

- *(deps)* Update hrzlgnm/actions action to v2.0.7 ([#2091](https://github.com/hrzlgnm/mdns-browser/pull/2091))

- *(deps)* Update actions/upload-artifact digest to 043fb46 ([#2092](https://github.com/hrzlgnm/mdns-browser/pull/2092))

- *(deps)* Update actions/upload-artifact action to v7.0.1 ([#2093](https://github.com/hrzlgnm/mdns-browser/pull/2093))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to be72b19 ([#2096](https://github.com/hrzlgnm/mdns-browser/pull/2096))

- *(deps)* Update hrzlgnm/actions action to v2.1.0 ([#2098](https://github.com/hrzlgnm/mdns-browser/pull/2098))

- *(deps)* Update softprops/action-gh-release digest to 3bb1273 ([#2100](https://github.com/hrzlgnm/mdns-browser/pull/2100))

- *(deps)* Update softprops/action-gh-release action to v3 ([#2101](https://github.com/hrzlgnm/mdns-browser/pull/2101))

- *(deps)* Lock file maintenance ([#2102](https://github.com/hrzlgnm/mdns-browser/pull/2102))

- *(deps)* Update hrzlgnm/actions action to v2.1.1 ([#2103](https://github.com/hrzlgnm/mdns-browser/pull/2103))

- *(deps)* Update archlinux:base-devel docker digest to 01bd0ee ([#2104](https://github.com/hrzlgnm/mdns-browser/pull/2104))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to d9bd9c7 ([#2105](https://github.com/hrzlgnm/mdns-browser/pull/2105))

- *(deps)* Lock file maintenance ([#2106](https://github.com/hrzlgnm/mdns-browser/pull/2106))

### Fixed

- Ensure url memo tracks reactive field changes ([#2107](https://github.com/hrzlgnm/mdns-browser/pull/2107))

### Maintenance

- *(ci)* Blazingly fast actionlint ([#2094](https://github.com/hrzlgnm/mdns-browser/pull/2094))

## [1.8.2] - 2026-04-08 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.8.1...mdns-browser-v1.8.2)

### Changed

- Use default options quick start example ([#2082](https://github.com/hrzlgnm/mdns-browser/pull/2082))

- Use sysfs instead of udev for GPU detection ([#2083](https://github.com/hrzlgnm/mdns-browser/pull/2083))

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 001c948 ([#2085](https://github.com/hrzlgnm/mdns-browser/pull/2085))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to dc56c02 ([#2084](https://github.com/hrzlgnm/mdns-browser/pull/2084))

## [1.8.1] - 2026-04-07 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.8.0...mdns-browser-v1.8.1)

### Added

- Webkit2gtk-nvidia-quirk: check primary gpu ([#2070](https://github.com/hrzlgnm/mdns-browser/pull/2070))

### Changed

- Add libudev-dev dependencies to docker containers ([#2073](https://github.com/hrzlgnm/mdns-browser/pull/2073))

- Add eudev libudev devel to void package builder ([#2075](https://github.com/hrzlgnm/mdns-browser/pull/2075))

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to 4a48384 ([#2071](https://github.com/hrzlgnm/mdns-browser/pull/2071))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to efcda21 ([#2072](https://github.com/hrzlgnm/mdns-browser/pull/2072))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 36341fe ([#2074](https://github.com/hrzlgnm/mdns-browser/pull/2074))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 61e37a9 ([#2076](https://github.com/hrzlgnm/mdns-browser/pull/2076))

- *(deps)* Update ubuntu:latest docker digest to 84e77de ([#2077](https://github.com/hrzlgnm/mdns-browser/pull/2077))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 5fa741c ([#2078](https://github.com/hrzlgnm/mdns-browser/pull/2078))

### Fixed

- Use ubuntu builder image to ensure build dependencies ([#2079](https://github.com/hrzlgnm/mdns-browser/pull/2079))

- Use ubuntu builder image the correct step ([#2080](https://github.com/hrzlgnm/mdns-browser/pull/2080))

## [1.8.0] - 2026-04-06 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.7.1...mdns-browser-v1.8.0)

### Added

- Create webkit2gtk-nvidia-quirk crate ([#2064](https://github.com/hrzlgnm/mdns-browser/pull/2064))

- Improve webkit2gtk nvidia workaround ([#2069](https://github.com/hrzlgnm/mdns-browser/pull/2069))

### Changed

- Add README to webkit2gtk-nvidia-quirk crate ([#2067](https://github.com/hrzlgnm/mdns-browser/pull/2067))

- Clarify the issues webkit2gtk has with nvidia drivers ([#2068](https://github.com/hrzlgnm/mdns-browser/pull/2068))

### Dependencies

- *(deps)* Lock file maintenance ([#2063](https://github.com/hrzlgnm/mdns-browser/pull/2063))

## [1.7.1] - 2026-04-05 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.7.0...mdns-browser-v1.7.1)

### Changed

- Cache platform tools ([#2059](https://github.com/hrzlgnm/mdns-browser/pull/2059))

### Dependencies

- *(deps)* Update mdns-sd digest to b6ddc18 ([#2058](https://github.com/hrzlgnm/mdns-browser/pull/2058))

- *(deps)* Update android-actions/setup-android digest to 40fd30f ([#2060](https://github.com/hrzlgnm/mdns-browser/pull/2060))

- *(deps)* Update mdns-sd digest to d5f9060 ([#2061](https://github.com/hrzlgnm/mdns-browser/pull/2061))

- *(deps)* Switch mdns-sd to crates.io version 0.19 ([#2062](https://github.com/hrzlgnm/mdns-browser/pull/2062))

## [1.7.0] - 2026-04-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.6.0...mdns-browser-v1.7.0)

### Added

- Display network interfaces for IP addresses ([#2054](https://github.com/hrzlgnm/mdns-browser/pull/2054))

### Changed

- Enable coderabbit auto-review ([#2051](https://github.com/hrzlgnm/mdns-browser/pull/2051))

- Update agent instructions ([#2052](https://github.com/hrzlgnm/mdns-browser/pull/2052))

- Update agents ([#2057](https://github.com/hrzlgnm/mdns-browser/pull/2057))

### Dependencies

- *(deps)* Update rust crate tauri-plugin-updater to v2.10.1 ([#2055](https://github.com/hrzlgnm/mdns-browser/pull/2055))

- *(deps)* Lock file maintenance ([#2056](https://github.com/hrzlgnm/mdns-browser/pull/2056))

## [1.6.0] - 2026-04-03 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.5.13...mdns-browser-v1.6.0)

### Added

- Improve splashscreen to not be timer based anymore ([#2049](https://github.com/hrzlgnm/mdns-browser/pull/2049))

- Set mdns ip check interval to 1s ([#2050](https://github.com/hrzlgnm/mdns-browser/pull/2050))

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to 0cce2e4 ([#2042](https://github.com/hrzlgnm/mdns-browser/pull/2042))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to b11278a ([#2043](https://github.com/hrzlgnm/mdns-browser/pull/2043))

- *(deps)* Update hrzlgnm/actions action to v2.0.5 ([#2045](https://github.com/hrzlgnm/mdns-browser/pull/2045))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 56c1ad4 ([#2044](https://github.com/hrzlgnm/mdns-browser/pull/2044))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 3c91822 ([#2046](https://github.com/hrzlgnm/mdns-browser/pull/2046))

- *(deps)* Update hrzlgnm/actions action to v2.0.6 ([#2047](https://github.com/hrzlgnm/mdns-browser/pull/2047))

- *(deps)* Update rust crate tokio to v1.51.0 ([#2048](https://github.com/hrzlgnm/mdns-browser/pull/2048))

## [1.5.13] - 2026-03-29 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.5.12...mdns-browser-v1.5.13)

### Dependencies

- *(deps)* Update actions/download-artifact digest to 3e5f45b ([#2002](https://github.com/hrzlgnm/mdns-browser/pull/2002))

- *(deps)* Update swatinem/rust-cache digest to c676846 ([#2003](https://github.com/hrzlgnm/mdns-browser/pull/2003))

- *(deps)* Update swatinem/rust-cache digest to e18b497 ([#2004](https://github.com/hrzlgnm/mdns-browser/pull/2004))

- *(deps)* Update rust crate clap to v4.6.0 ([#2005](https://github.com/hrzlgnm/mdns-browser/pull/2005))

- *(deps)* Update dorny/paths-filter action to v3.0.3 ([#2006](https://github.com/hrzlgnm/mdns-browser/pull/2006))

- *(deps)* Update dorny/paths-filter action to v4 ([#2007](https://github.com/hrzlgnm/mdns-browser/pull/2007))

- *(deps)* Update release-drafter/release-drafter action to v7 ([#2008](https://github.com/hrzlgnm/mdns-browser/pull/2008))

- *(deps)* Update rust crate serde_with to v3.18.0 ([#2009](https://github.com/hrzlgnm/mdns-browser/pull/2009))

- *(deps)* Update dorny/paths-filter action to v4.0.1 ([#2010](https://github.com/hrzlgnm/mdns-browser/pull/2010))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 405a8aa ([#2011](https://github.com/hrzlgnm/mdns-browser/pull/2011))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to b8ab6fb ([#2012](https://github.com/hrzlgnm/mdns-browser/pull/2012))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 3a2fdc6 ([#2013](https://github.com/hrzlgnm/mdns-browser/pull/2013))

- *(deps)* Update softprops/action-gh-release digest to b25b93d ([#2014](https://github.com/hrzlgnm/mdns-browser/pull/2014))

- *(deps)* Update tauri-apps/tauri-action action to v0.6.2 ([#2015](https://github.com/hrzlgnm/mdns-browser/pull/2015))

- *(deps)* Update softprops/action-gh-release digest to 153bb8e ([#2016](https://github.com/hrzlgnm/mdns-browser/pull/2016))

- *(deps)* Update archlinux:base-devel docker digest to 87c122f ([#2018](https://github.com/hrzlgnm/mdns-browser/pull/2018))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 0d86f89 ([#2019](https://github.com/hrzlgnm/mdns-browser/pull/2019))

- *(deps)* Update ubuntu:latest docker digest to 9d6e6f7 ([#2020](https://github.com/hrzlgnm/mdns-browser/pull/2020))

- *(deps)* Update ubuntu:latest docker digest to 0d39fcc ([#2022](https://github.com/hrzlgnm/mdns-browser/pull/2022))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to cb26790 ([#2021](https://github.com/hrzlgnm/mdns-browser/pull/2021))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to a51e2e1 ([#2023](https://github.com/hrzlgnm/mdns-browser/pull/2023))

- *(deps)* Update release-drafter/release-drafter action to v7.1.0 ([#2024](https://github.com/hrzlgnm/mdns-browser/pull/2024))

- *(deps)* Update release-drafter/release-drafter action to v7.1.1 ([#2026](https://github.com/hrzlgnm/mdns-browser/pull/2026))

- *(deps)* Update dependency cargo-nextest to v0.9.131 ([#2025](https://github.com/hrzlgnm/mdns-browser/pull/2025))

- *(deps)* Update ubuntu:latest docker digest to 186072b ([#2027](https://github.com/hrzlgnm/mdns-browser/pull/2027))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 3d1f37d ([#2028](https://github.com/hrzlgnm/mdns-browser/pull/2028))

- *(deps)* Update anchore/scan-action action to v7.4.0 ([#2030](https://github.com/hrzlgnm/mdns-browser/pull/2030))

- *(deps)* Update anchore/sbom-action digest to e22c389 ([#2029](https://github.com/hrzlgnm/mdns-browser/pull/2029))

- *(deps)* Update dependency cargo-nextest to v0.9.132 ([#2031](https://github.com/hrzlgnm/mdns-browser/pull/2031))

- *(deps)* Update archlinux:base-devel docker digest to 233f521 ([#2032](https://github.com/hrzlgnm/mdns-browser/pull/2032))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 0483b22 ([#2033](https://github.com/hrzlgnm/mdns-browser/pull/2033))

- *(deps)* Update rust crate ipconfig to v0.3.3 ([#2034](https://github.com/hrzlgnm/mdns-browser/pull/2034))

- *(deps)* Update rust crate ipconfig to v0.3.4 ([#2035](https://github.com/hrzlgnm/mdns-browser/pull/2035))

- *(deps)* Update android-actions/setup-android action to v4 ([#2036](https://github.com/hrzlgnm/mdns-browser/pull/2036))

- *(deps)* Pin dtolnay/rust-toolchain action to 631a55b ([#2037](https://github.com/hrzlgnm/mdns-browser/pull/2037))

- *(deps)* Update dtolnay/rust-toolchain digest to 29eef33 ([#2038](https://github.com/hrzlgnm/mdns-browser/pull/2038))

- *(deps)* Update mikepenz/action-junit-report digest to bccf2e3 ([#2039](https://github.com/hrzlgnm/mdns-browser/pull/2039))

- *(deps)* Update dependency komac to v2.16.0 ([#2040](https://github.com/hrzlgnm/mdns-browser/pull/2040))

### Fixed

- Resolve 3 security vulnerabilities in dependencies ([#2041](https://github.com/hrzlgnm/mdns-browser/pull/2041))

## [1.5.12] - 2026-03-11 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.5.11...mdns-browser-v1.5.12)

### Changed

- Temporary disable sscache to debug #1964 ([#1964](https://github.com/hrzlgnm/mdns-browser/pull/1964)) ([#1965](https://github.com/hrzlgnm/mdns-browser/pull/1965))

- Cached install komac using cargo-install ([#1973](https://github.com/hrzlgnm/mdns-browser/pull/1973))

- Pass winget token via env to komac ([#1976](https://github.com/hrzlgnm/mdns-browser/pull/1976))

- Improve cache-tools job ordering ([#1978](https://github.com/hrzlgnm/mdns-browser/pull/1978))

- Enable SCCACHE action again ([#1979](https://github.com/hrzlgnm/mdns-browser/pull/1979))

- Update agent instructions ([#1982](https://github.com/hrzlgnm/mdns-browser/pull/1982))

- Address a leftover review comment ([#1984](https://github.com/hrzlgnm/mdns-browser/pull/1984))

- Add actionlint and shellcheck to arch aur builder ([#1991](https://github.com/hrzlgnm/mdns-browser/pull/1991))

- Don't allow skipping actionlint job ([#1994](https://github.com/hrzlgnm/mdns-browser/pull/1994))

### Dependencies

- *(deps)* Update dependency cargo-auditable to v0.7.4 ([#1966](https://github.com/hrzlgnm/mdns-browser/pull/1966))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to f83d313 ([#1967](https://github.com/hrzlgnm/mdns-browser/pull/1967))

- *(deps)* Update hrzlgnm/actions action to v2.0.4 ([#1977](https://github.com/hrzlgnm/mdns-browser/pull/1977))

- *(deps)* Update release-drafter/release-drafter action to v6.3.0 ([#1980](https://github.com/hrzlgnm/mdns-browser/pull/1980))

- *(deps)* Update release-drafter/release-drafter action to v6.4.0 ([#1981](https://github.com/hrzlgnm/mdns-browser/pull/1981))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 6bb7b3e ([#1992](https://github.com/hrzlgnm/mdns-browser/pull/1992))

- *(deps)* Pin ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder docker tag to 6bb7b3e ([#1993](https://github.com/hrzlgnm/mdns-browser/pull/1993))

- *(deps)* Update archlinux:base-devel docker digest to b3c1ff7 ([#1997](https://github.com/hrzlgnm/mdns-browser/pull/1997))

- *(deps)* Update anchore/sbom-action digest to 57aae52 ([#1996](https://github.com/hrzlgnm/mdns-browser/pull/1996))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 0d1a4ba ([#1998](https://github.com/hrzlgnm/mdns-browser/pull/1998))

- *(deps)* Update dependency cargo-nextest to v0.9.130 ([#1999](https://github.com/hrzlgnm/mdns-browser/pull/1999))

- *(deps)* Update rust crate mdns-sd to v0.18.2 ([#2000](https://github.com/hrzlgnm/mdns-browser/pull/2000))

- *(deps)* Lock file maintenance ([#2001](https://github.com/hrzlgnm/mdns-browser/pull/2001))

### Fixed

- Use RULESET_ID secret instead of hardcoded ruleset ID ([#1986](https://github.com/hrzlgnm/mdns-browser/pull/1986))

- Address issues reported by actionlint ([#1988](https://github.com/hrzlgnm/mdns-browser/pull/1988))

### Maintenance

- *(ci)* Extract cargo-edit installation into reusable workflow ([#1969](https://github.com/hrzlgnm/mdns-browser/pull/1969))

- Add permission comments and remove redundant comments from workflows ([#1985](https://github.com/hrzlgnm/mdns-browser/pull/1985))

- Add actionlint validation step to CI workflow ([#1990](https://github.com/hrzlgnm/mdns-browser/pull/1990))

## [1.5.11] - 2026-03-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.5.10...mdns-browser-v1.5.11)

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to e110288 ([#1962](https://github.com/hrzlgnm/mdns-browser/pull/1962))

- *(deps)* Lock file maintenance ([#1963](https://github.com/hrzlgnm/mdns-browser/pull/1963))

## [1.5.10] - 2026-03-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.5.9...mdns-browser-v1.5.10)

### Changed

- Consolidate winget jobs to install komac only once ([#1957](https://github.com/hrzlgnm/mdns-browser/pull/1957))

### Dependencies

- *(deps)* Update dependency cargo-auditable to v0.7.3 ([#1958](https://github.com/hrzlgnm/mdns-browser/pull/1958))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to bfdb24f ([#1959](https://github.com/hrzlgnm/mdns-browser/pull/1959))

- *(deps)* Update hrzlgnm/actions action to v2.0.3 ([#1960](https://github.com/hrzlgnm/mdns-browser/pull/1960))

- *(deps)* Update tauri monorepo ([#1961](https://github.com/hrzlgnm/mdns-browser/pull/1961))

## [1.5.9] - 2026-03-03 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.5.8...mdns-browser-v1.5.9)

### Changed

- Increase collapse limit for dependency updates ([#1949](https://github.com/hrzlgnm/mdns-browser/pull/1949))

- Self sign macOS bundle ([#1955](https://github.com/hrzlgnm/mdns-browser/pull/1955))

### Dependencies

- *(deps)* Update mikepenz/action-junit-report digest to 49b2ca0 ([#1950](https://github.com/hrzlgnm/mdns-browser/pull/1950))

- *(deps)* Update dependency cargo-edit to v0.13.9 ([#1953](https://github.com/hrzlgnm/mdns-browser/pull/1953))

- *(deps)* Update archlinux:base-devel docker digest to a4e49d3 ([#1952](https://github.com/hrzlgnm/mdns-browser/pull/1952))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to d06a3c6 ([#1954](https://github.com/hrzlgnm/mdns-browser/pull/1954))

- *(deps)* Update rust crate tokio to v1.50.0 ([#1956](https://github.com/hrzlgnm/mdns-browser/pull/1956))

## [1.5.8] - 2026-03-01 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.5.7...mdns-browser-v1.5.8)

### Dependencies

- *(deps)* Update rust crate mdns-sd to v0.18.1 ([#1942](https://github.com/hrzlgnm/mdns-browser/pull/1942))

- *(deps)* Lock file maintenance ([#1943](https://github.com/hrzlgnm/mdns-browser/pull/1943))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 1770b94 ([#1944](https://github.com/hrzlgnm/mdns-browser/pull/1944))

- *(deps)* Update rust crate leptos to v0.8.17 ([#1945](https://github.com/hrzlgnm/mdns-browser/pull/1945))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to f1c91f3 ([#1946](https://github.com/hrzlgnm/mdns-browser/pull/1946))

- *(deps)* Lock file maintenance ([#1948](https://github.com/hrzlgnm/mdns-browser/pull/1948))

## [1.5.7] - 2026-02-28 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.5.6...mdns-browser-v1.5.7)

### Changed

- Move man page to docs ([#1924](https://github.com/hrzlgnm/mdns-browser/pull/1924))

- Remove unused file ([#1925](https://github.com/hrzlgnm/mdns-browser/pull/1925))

### Dependencies

- *(deps)* Update dependency cargo-nextest to v0.9.129 ([#1927](https://github.com/hrzlgnm/mdns-browser/pull/1927))

- *(deps)* Update baptiste0928/cargo-install digest to f204293 ([#1928](https://github.com/hrzlgnm/mdns-browser/pull/1928))

- *(deps)* Update rust crate chrono to v0.4.44 ([#1929](https://github.com/hrzlgnm/mdns-browser/pull/1929))

- *(deps)* Update archlinux:base-devel docker digest to f7227ef ([#1930](https://github.com/hrzlgnm/mdns-browser/pull/1930))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 738111f ([#1931](https://github.com/hrzlgnm/mdns-browser/pull/1931))

- *(deps)* Update mikepenz/action-junit-report digest to 5e05ac0 ([#1933](https://github.com/hrzlgnm/mdns-browser/pull/1933))

- *(deps)* Update anchore/sbom-action digest to 17ae174 ([#1932](https://github.com/hrzlgnm/mdns-browser/pull/1932))

- *(deps)* Update hrzlgnm/actions action to v2.0.2 ([#1934](https://github.com/hrzlgnm/mdns-browser/pull/1934))

- *(deps)* Update rust crate serde_with to v3.17.0 ([#1935](https://github.com/hrzlgnm/mdns-browser/pull/1935))

- *(deps)* Update actions/attest-sbom action to v4 ([#1937](https://github.com/hrzlgnm/mdns-browser/pull/1937))

- *(deps)* Update github artifact actions (major) ([#1938](https://github.com/hrzlgnm/mdns-browser/pull/1938))

- *(deps)* Update actions/attest-build-provenance action to v4 ([#1936](https://github.com/hrzlgnm/mdns-browser/pull/1936))

- *(deps)* Consolidate actions/attest-build-provenance and actions/attest-sbom into actions/attest ([#1940](https://github.com/hrzlgnm/mdns-browser/pull/1940))

- *(deps)* Pin actions/attest action to 59d8942 ([#1941](https://github.com/hrzlgnm/mdns-browser/pull/1941))

## [1.5.6] - 2026-02-21 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.5.5...mdns-browser-v1.5.6)

### Changed

- Remove debug logging statements ([#1923](https://github.com/hrzlgnm/mdns-browser/pull/1923))

- Rename debug symbol artifacts ([#1922](https://github.com/hrzlgnm/mdns-browser/pull/1922))

## [1.5.5] - 2026-02-21 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.5.4...mdns-browser-v1.5.5)

### Changed

- Remove debug logs for received events ([#1921](https://github.com/hrzlgnm/mdns-browser/pull/1921))

## [1.5.4] - 2026-02-21 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.5.3...mdns-browser-v1.5.4)

### Added

- Add debug symbols attestation and upload for all desktop platforms ([#1919](https://github.com/hrzlgnm/mdns-browser/pull/1919))

### Changed

- Optimize interface filtering ([#1918](https://github.com/hrzlgnm/mdns-browser/pull/1918))

## [1.5.3] - 2026-02-20 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.5.2...mdns-browser-v1.5.3)

### Dependencies

- *(deps)* Update dependency cargo-nextest to v0.9.128 ([#1916](https://github.com/hrzlgnm/mdns-browser/pull/1916))

### Fixed

- Aur deployment key setup ([#1917](https://github.com/hrzlgnm/mdns-browser/pull/1917))

## [1.5.2] - 2026-02-19 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.5.1...mdns-browser-v1.5.2)

### Added

- *(aur)* Use plain executable for mdns-browser-bin ([#1915](https://github.com/hrzlgnm/mdns-browser/pull/1915))

### Changed

- Update copyright years to 2026 ([#1906](https://github.com/hrzlgnm/mdns-browser/pull/1906))

- Make all dependencies workspace dependencies ([#1910](https://github.com/hrzlgnm/mdns-browser/pull/1910))

### Dependencies

- *(deps)* Update rust crate clap to v4.5.60 ([#1912](https://github.com/hrzlgnm/mdns-browser/pull/1912))

### Fixed

- Upload sbom to release in workflow_call context ([#1913](https://github.com/hrzlgnm/mdns-browser/pull/1913))

- Use env vars for secrets in workflows to prevent log exposure ([#1914](https://github.com/hrzlgnm/mdns-browser/pull/1914))

## [1.5.1] - 2026-02-18 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.5.0...mdns-browser-v1.5.1)

### Changed

- Use binary without bundler type in void package ([#1904](https://github.com/hrzlgnm/mdns-browser/pull/1904))

- Update year in LICENSE ([#1905](https://github.com/hrzlgnm/mdns-browser/pull/1905))

## [1.5.0] - 2026-02-18 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.4.2...mdns-browser-v1.5.0)

### Added

- Enable auto updates for bundle types deb and rpm ([#1900](https://github.com/hrzlgnm/mdns-browser/pull/1900))

### Changed

- Update aur templates to remove stripping ([#1902](https://github.com/hrzlgnm/mdns-browser/pull/1902))

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 8534b6a ([#1899](https://github.com/hrzlgnm/mdns-browser/pull/1899))

- *(deps)* Update dependency tauri-cli to v2.10.0 ([#1903](https://github.com/hrzlgnm/mdns-browser/pull/1903))

## [1.4.2] - 2026-02-18 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.4.1...mdns-browser-v1.4.2)

### Dependencies

- *(deps)* Update hrzlgnm/actions action to v2.0.1 ([#1888](https://github.com/hrzlgnm/mdns-browser/pull/1888))

- *(deps)* Update rust crate clap to v4.5.59 ([#1889](https://github.com/hrzlgnm/mdns-browser/pull/1889))

- *(deps)* Update rust crate leptos to v0.8.16 ([#1890](https://github.com/hrzlgnm/mdns-browser/pull/1890))

- *(deps)* Lock file maintenance ([#1892](https://github.com/hrzlgnm/mdns-browser/pull/1892))

- *(deps)* Update archlinux:base-devel docker digest to 839e930 ([#1893](https://github.com/hrzlgnm/mdns-browser/pull/1893))

- *(deps)* Update ubuntu:latest docker digest to 25f3726 ([#1894](https://github.com/hrzlgnm/mdns-browser/pull/1894))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to d5b1842 ([#1895](https://github.com/hrzlgnm/mdns-browser/pull/1895))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 9c8532d ([#1896](https://github.com/hrzlgnm/mdns-browser/pull/1896))

- *(deps)* Update ubuntu:latest docker digest to d1e2e92 ([#1897](https://github.com/hrzlgnm/mdns-browser/pull/1897))

- *(deps)* Update rust crate leptos to v0.8.16 ([#1898](https://github.com/hrzlgnm/mdns-browser/pull/1898))

## [1.4.1] - 2026-02-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.4.0...mdns-browser-v1.4.1)

### Dependencies

- *(deps)* Update dependency cargo-nextest to v0.9.127 ([#1882](https://github.com/hrzlgnm/mdns-browser/pull/1882))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to ee97f53 ([#1883](https://github.com/hrzlgnm/mdns-browser/pull/1883))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 3a00381 ([#1884](https://github.com/hrzlgnm/mdns-browser/pull/1884))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 7a1cffc ([#1885](https://github.com/hrzlgnm/mdns-browser/pull/1885))

- *(deps)* Update rust crate futures to v0.3.32 ([#1886](https://github.com/hrzlgnm/mdns-browser/pull/1886))

- *(deps)* Update rust crate mdns-sd to 0.18 ([#1887](https://github.com/hrzlgnm/mdns-browser/pull/1887))

## [1.4.0] - 2026-02-11 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.3.2...mdns-browser-v1.4.0)

### Changed

- Add link to terminal based app ([#1872](https://github.com/hrzlgnm/mdns-browser/pull/1872))

- Fix wording and indentation ([#1874](https://github.com/hrzlgnm/mdns-browser/pull/1874))

- Consolidate release workflows into single unified workflow ([#1878](https://github.com/hrzlgnm/mdns-browser/pull/1878))

- Rename release workflow to be more shorter and concise ([#1881](https://github.com/hrzlgnm/mdns-browser/pull/1881))

### Dependencies

- *(deps)* Update re-actors/alls-green digest to a638d64 ([#1867](https://github.com/hrzlgnm/mdns-browser/pull/1867))

- *(deps)* Update hrzlgnm/actions action to v1.6.7 ([#1869](https://github.com/hrzlgnm/mdns-browser/pull/1869))

- *(deps)* Update archlinux:base-devel docker digest to 7c81df5 ([#1868](https://github.com/hrzlgnm/mdns-browser/pull/1868))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 1912107 ([#1870](https://github.com/hrzlgnm/mdns-browser/pull/1870))

- *(deps)* Update hrzlgnm/actions action to v2 ([#1871](https://github.com/hrzlgnm/mdns-browser/pull/1871))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 2a907be ([#1873](https://github.com/hrzlgnm/mdns-browser/pull/1873))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 3176c6b ([#1876](https://github.com/hrzlgnm/mdns-browser/pull/1876))

- *(deps)* Update rust crate clap to v4.5.58 ([#1877](https://github.com/hrzlgnm/mdns-browser/pull/1877))

- *(deps)* Update dependency cargo-edit to v0.13.8 ([#1879](https://github.com/hrzlgnm/mdns-browser/pull/1879))

### Fixed

- Various issues in the new release workflow ([#1880](https://github.com/hrzlgnm/mdns-browser/pull/1880))

## [1.3.2] - 2026-02-08 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.3.1...mdns-browser-v1.3.2)

### Changed

- Add man page ([#1866](https://github.com/hrzlgnm/mdns-browser/pull/1866))

### Dependencies

- *(deps)* Update hrzlgnm/actions action to v1.6.6 ([#1864](https://github.com/hrzlgnm/mdns-browser/pull/1864))

- *(deps)* Update re-actors/alls-green digest to b4ca9c2 ([#1865](https://github.com/hrzlgnm/mdns-browser/pull/1865))

## [1.3.1] - 2026-02-07 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.3.0...mdns-browser-v1.3.1)

### Changed

- Tweak fetch-depth of checkout steps ([#1857](https://github.com/hrzlgnm/mdns-browser/pull/1857))

- Update MSRV to 1.88 to allow for security updates ([#1861](https://github.com/hrzlgnm/mdns-browser/pull/1861))

### Dependencies

- *(deps)* Update anchore/sbom-action digest to 28d7154 ([#1853](https://github.com/hrzlgnm/mdns-browser/pull/1853))

- *(deps)* Update anchore/scan-action action to v7.3.2 ([#1854](https://github.com/hrzlgnm/mdns-browser/pull/1854))

- *(deps)* Update hrzlgnm/actions action to v1.6.4 ([#1855](https://github.com/hrzlgnm/mdns-browser/pull/1855))

- *(deps)* Update tauri monorepo ([#1856](https://github.com/hrzlgnm/mdns-browser/pull/1856))

- *(deps)* Update dependency cargo-nextest to v0.9.126 ([#1858](https://github.com/hrzlgnm/mdns-browser/pull/1858))

- *(deps)* Update hrzlgnm/actions action to v1.6.5 ([#1859](https://github.com/hrzlgnm/mdns-browser/pull/1859))

- *(deps)* Lock file maintenance ([#1862](https://github.com/hrzlgnm/mdns-browser/pull/1862))

## [1.3.0] - 2026-02-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.2.3...mdns-browser-v1.3.0)

### Added

- Enable stripping ([#1837](https://github.com/hrzlgnm/mdns-browser/pull/1837))

### Changed

- Add AGENTS.md ([#1833](https://github.com/hrzlgnm/mdns-browser/pull/1833))

- Simplify clippy command and also check tests ([#1834](https://github.com/hrzlgnm/mdns-browser/pull/1834))

- Configure version resolver in release drafter ([#1835](https://github.com/hrzlgnm/mdns-browser/pull/1835))

- Remove version extraction step from release drafter ([#1836](https://github.com/hrzlgnm/mdns-browser/pull/1836))

- Remove Release Drafter trigger from bump version workflow ([#1838](https://github.com/hrzlgnm/mdns-browser/pull/1838))

- Add 'enhancement' label to minor version changes ([#1852](https://github.com/hrzlgnm/mdns-browser/pull/1852))

### Dependencies

- *(deps)* Update hrzlgnm/actions action to v1.6.3 ([#1846](https://github.com/hrzlgnm/mdns-browser/pull/1846))

- *(deps)* Update mikepenz/action-junit-report digest to 74626db ([#1843](https://github.com/hrzlgnm/mdns-browser/pull/1843))

- *(deps)* Update archlinux:base-devel docker digest to 9387492 ([#1841](https://github.com/hrzlgnm/mdns-browser/pull/1841))

- *(deps)* Update dependency cargo-nextest to v0.9.125 ([#1845](https://github.com/hrzlgnm/mdns-browser/pull/1845))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 28fdbec ([#1842](https://github.com/hrzlgnm/mdns-browser/pull/1842))

- *(deps)* Update anchore/sbom-action digest to deef08a ([#1840](https://github.com/hrzlgnm/mdns-browser/pull/1840))

- *(deps)* Update actions/checkout digest to de0fac2 ([#1839](https://github.com/hrzlgnm/mdns-browser/pull/1839))

- *(deps)* Update actions/attest-build-provenance action to v3.2.0 ([#1847](https://github.com/hrzlgnm/mdns-browser/pull/1847))

- *(deps)* Update anchore/scan-action action to v7.3.1 ([#1844](https://github.com/hrzlgnm/mdns-browser/pull/1844))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 6f471f9 ([#1850](https://github.com/hrzlgnm/mdns-browser/pull/1850))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to ae41dd8 ([#1849](https://github.com/hrzlgnm/mdns-browser/pull/1849))

- *(deps)* Update dependency tauri-cli to v2.10.0 ([#1848](https://github.com/hrzlgnm/mdns-browser/pull/1848))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 5c4ee0a ([#1851](https://github.com/hrzlgnm/mdns-browser/pull/1851))

## [1.2.3] - 2026-02-03 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.2.2...mdns-browser-v1.2.3)

### Dependencies

- *(deps)* Lock file maintenance ([#1832](https://github.com/hrzlgnm/mdns-browser/pull/1832))

## [1.2.2] - 2026-02-03 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.2.1...mdns-browser-v1.2.2)

### Changed

- Fix workflow typo and improve SSH key handling ([#1829](https://github.com/hrzlgnm/mdns-browser/pull/1829))

- Quote environment vars when writing to github environment ([#1830](https://github.com/hrzlgnm/mdns-browser/pull/1830))

- Ensure new line in AUR deploy key setup ([#1831](https://github.com/hrzlgnm/mdns-browser/pull/1831))

- Increase release optimization to level 'z' and retain debug info ([#1825](https://github.com/hrzlgnm/mdns-browser/pull/1825))

## [1.2.1] - 2026-01-28 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.2.0...mdns-browser-v1.2.1)

### Fixed

- Ignore service type removal events ([#1828](https://github.com/hrzlgnm/mdns-browser/pull/1828))

## [1.2.0] - 2026-01-27 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.1.2...mdns-browser-v1.2.0)

### Dependencies

- *(deps)* Update dependency cargo-nextest to v0.9.123 ([#1822](https://github.com/hrzlgnm/mdns-browser/pull/1822))

- *(deps)* Update dependency cargo-nextest to v0.9.124 ([#1823](https://github.com/hrzlgnm/mdns-browser/pull/1823))

### Fixed

- Skip service subtypes in service type enumeration ([#1824](https://github.com/hrzlgnm/mdns-browser/pull/1824))

## [1.1.2] - 2026-01-22 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.1.1...mdns-browser-v1.1.2)

### Changed

- Vendor thaw-ui to be able to update dependencies ([#1806](https://github.com/hrzlgnm/mdns-browser/pull/1806))

### Dependencies

- *(deps)* Update rust crate thiserror to v2.0.18 ([#1808](https://github.com/hrzlgnm/mdns-browser/pull/1808))

- *(deps)* Update ubuntu:latest docker digest to cd1dba6 ([#1809](https://github.com/hrzlgnm/mdns-browser/pull/1809))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 651fd6a ([#1810](https://github.com/hrzlgnm/mdns-browser/pull/1810))

- *(deps)* Update hrzlgnm/actions action to v1.6.2 ([#1811](https://github.com/hrzlgnm/mdns-browser/pull/1811))

- *(deps)* Update release-drafter/release-drafter action to v6.1.1 ([#1812](https://github.com/hrzlgnm/mdns-browser/pull/1812))

- *(deps)* Update archlinux:base-devel docker digest to d2bd09b ([#1813](https://github.com/hrzlgnm/mdns-browser/pull/1813))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 2a774f7 ([#1814](https://github.com/hrzlgnm/mdns-browser/pull/1814))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 4241b9d ([#1815](https://github.com/hrzlgnm/mdns-browser/pull/1815))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 650f432 ([#1816](https://github.com/hrzlgnm/mdns-browser/pull/1816))

- *(deps)* Update anchore/sbom-action digest to 62ad528 ([#1817](https://github.com/hrzlgnm/mdns-browser/pull/1817))

- *(deps)* Update anchore/scan-action action to v7.3.0 ([#1818](https://github.com/hrzlgnm/mdns-browser/pull/1818))

- *(deps)* Update actions/setup-java digest to be666c2 ([#1819](https://github.com/hrzlgnm/mdns-browser/pull/1819))

- *(deps)* Update release-drafter/release-drafter action to v6.2.0 ([#1820](https://github.com/hrzlgnm/mdns-browser/pull/1820))

- *(deps)* Lock file maintenance ([#1821](https://github.com/hrzlgnm/mdns-browser/pull/1821))

## [1.1.1] - 2026-01-17 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.1.0...mdns-browser-v1.1.1)

### Dependencies

- *(deps)* Update rust crate mdns-sd to v0.17.2 ([#1802](https://github.com/hrzlgnm/mdns-browser/pull/1802))

- *(deps)* Lock file maintenance ([#1803](https://github.com/hrzlgnm/mdns-browser/pull/1803))

## [1.1.0] - 2026-01-16 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.0.8...mdns-browser-v1.1.0)

### Added

- Reduce splashscreen duration ([#1798](https://github.com/hrzlgnm/mdns-browser/pull/1798))

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to e115fa3 ([#1794](https://github.com/hrzlgnm/mdns-browser/pull/1794))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to c54bcb7 ([#1795](https://github.com/hrzlgnm/mdns-browser/pull/1795))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to a974cb8 ([#1796](https://github.com/hrzlgnm/mdns-browser/pull/1796))

- *(deps)* Update rust crate chrono to v0.4.43 ([#1797](https://github.com/hrzlgnm/mdns-browser/pull/1797))

- *(deps)* Update ubuntu:latest docker digest to 7a39814 ([#1799](https://github.com/hrzlgnm/mdns-browser/pull/1799))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 355deb4 ([#1800](https://github.com/hrzlgnm/mdns-browser/pull/1800))

- *(deps)* Lock file maintenance ([#1801](https://github.com/hrzlgnm/mdns-browser/pull/1801))

## [1.0.8] - 2026-01-14 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.0.7...mdns-browser-v1.0.8)

### Dependencies

- *(deps)* Update dependency cargo-nextest to v0.9.118 ([#1779](https://github.com/hrzlgnm/mdns-browser/pull/1779))

- *(deps)* Update archlinux:base-devel docker digest to ebcaeca ([#1780](https://github.com/hrzlgnm/mdns-browser/pull/1780))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 675f6b3 ([#1781](https://github.com/hrzlgnm/mdns-browser/pull/1781))

- *(deps)* Update rust crate serde_json to v1.0.149 ([#1782](https://github.com/hrzlgnm/mdns-browser/pull/1782))

- *(deps)* Update dependency cargo-nextest to v0.9.120 ([#1783](https://github.com/hrzlgnm/mdns-browser/pull/1783))

- *(deps)* Update anchore/sbom-action digest to 0b82b0b ([#1784](https://github.com/hrzlgnm/mdns-browser/pull/1784))

- *(deps)* Update anchore/scan-action action to v7.2.3 ([#1785](https://github.com/hrzlgnm/mdns-browser/pull/1785))

- *(deps)* Update hrzlgnm/actions action to v1.6.1 ([#1786](https://github.com/hrzlgnm/mdns-browser/pull/1786))

- *(deps)* Update rust crate tauri-plugin-opener to v2.5.3 ([#1787](https://github.com/hrzlgnm/mdns-browser/pull/1787))

- *(deps)* Update rust crate tauri-plugin-log to v2.8.0 ([#1788](https://github.com/hrzlgnm/mdns-browser/pull/1788))

- *(deps)* Update dependency cargo-nextest to v0.9.121 ([#1789](https://github.com/hrzlgnm/mdns-browser/pull/1789))

- *(deps)* Update archlinux:base-devel docker digest to 84c36fa ([#1790](https://github.com/hrzlgnm/mdns-browser/pull/1790))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 3596d1a ([#1791](https://github.com/hrzlgnm/mdns-browser/pull/1791))

- *(deps)* Update dependency cargo-nextest to v0.9.122 ([#1792](https://github.com/hrzlgnm/mdns-browser/pull/1792))

- *(deps)* Lock file maintenance ([#1793](https://github.com/hrzlgnm/mdns-browser/pull/1793))

## [1.0.7] - 2026-01-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.0.6...mdns-browser-v1.0.7)

### Changed

- *(zed)* Extend zed tasks ([#1764](https://github.com/hrzlgnm/mdns-browser/pull/1764))

### Dependencies

- *(deps)* Update hrzlgnm/actions action to v1.5.7 ([#1756](https://github.com/hrzlgnm/mdns-browser/pull/1756))

- *(deps)* Update rust crate serde_json to v1.0.146 ([#1758](https://github.com/hrzlgnm/mdns-browser/pull/1758))

- *(deps)* Update anchore/sbom-action digest to a930d0a ([#1759](https://github.com/hrzlgnm/mdns-browser/pull/1759))

- *(deps)* Update archlinux:base-devel docker digest to 0a03ad5 ([#1760](https://github.com/hrzlgnm/mdns-browser/pull/1760))

- *(deps)* Update rust crate serde_json to v1.0.147 ([#1761](https://github.com/hrzlgnm/mdns-browser/pull/1761))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 9d818bf ([#1762](https://github.com/hrzlgnm/mdns-browser/pull/1762))

- *(deps)* Update dependency cargo-nextest to v0.9.116 ([#1765](https://github.com/hrzlgnm/mdns-browser/pull/1765))

- *(deps)* Update rust crate serde_json to v1.0.148 ([#1766](https://github.com/hrzlgnm/mdns-browser/pull/1766))

- *(deps)* Update archlinux:base-devel docker digest to f6b259c ([#1767](https://github.com/hrzlgnm/mdns-browser/pull/1767))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 142b950 ([#1768](https://github.com/hrzlgnm/mdns-browser/pull/1768))

- *(deps)* Update mikepenz/action-junit-report digest to a294a61 ([#1769](https://github.com/hrzlgnm/mdns-browser/pull/1769))

- *(deps)* Update hrzlgnm/actions action to v1.5.8 ([#1770](https://github.com/hrzlgnm/mdns-browser/pull/1770))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to a1c486c ([#1771](https://github.com/hrzlgnm/mdns-browser/pull/1771))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 6137e47 ([#1772](https://github.com/hrzlgnm/mdns-browser/pull/1772))

- *(deps)* Update hrzlgnm/actions action to v1.6.0 ([#1774](https://github.com/hrzlgnm/mdns-browser/pull/1774))

- *(deps)* Update dependency cargo-nextest to v0.9.117 ([#1773](https://github.com/hrzlgnm/mdns-browser/pull/1773))

- *(deps)* Update rust crate clap to v4.5.54 ([#1775](https://github.com/hrzlgnm/mdns-browser/pull/1775))

- *(deps)* Update rust crate tokio to v1.49.0 ([#1777](https://github.com/hrzlgnm/mdns-browser/pull/1777))

- *(deps)* Update tauri-apps/tauri-action action to v0.6.1 ([#1776](https://github.com/hrzlgnm/mdns-browser/pull/1776))

- *(deps)* Update rust crate icondata to 0.7 ([#1778](https://github.com/hrzlgnm/mdns-browser/pull/1778))

## [1.0.6] - 2025-12-19 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.0.5...mdns-browser-v1.0.6)

### Changed

- Make package version links ([#1748](https://github.com/hrzlgnm/mdns-browser/pull/1748))

- Make latest releases links, too ([#1749](https://github.com/hrzlgnm/mdns-browser/pull/1749))

- Fix spacing in acknowledgment section of README ([#1753](https://github.com/hrzlgnm/mdns-browser/pull/1753))

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to 9414f5b ([#1750](https://github.com/hrzlgnm/mdns-browser/pull/1750))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 068aaec ([#1751](https://github.com/hrzlgnm/mdns-browser/pull/1751))

- *(deps)* Update actions/attest-build-provenance action to v3.1.0 ([#1752](https://github.com/hrzlgnm/mdns-browser/pull/1752))

- *(deps)* Update rust crate leptos to v0.8.15 ([#1754](https://github.com/hrzlgnm/mdns-browser/pull/1754))

- *(deps)* Lock file maintenance ([#1755](https://github.com/hrzlgnm/mdns-browser/pull/1755))

## [1.0.5] - 2025-12-16 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.0.4...mdns-browser-v1.0.5)

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 2498279 ([#1739](https://github.com/hrzlgnm/mdns-browser/pull/1739))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 8b37b98 ([#1740](https://github.com/hrzlgnm/mdns-browser/pull/1740))

- *(deps)* Update dependency cargo-nextest to v0.9.115 ([#1742](https://github.com/hrzlgnm/mdns-browser/pull/1742))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to f0d8065 ([#1741](https://github.com/hrzlgnm/mdns-browser/pull/1741))

- *(deps)* Update archlinux:base-devel docker digest to 1635f38 ([#1744](https://github.com/hrzlgnm/mdns-browser/pull/1744))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 8babd70 ([#1746](https://github.com/hrzlgnm/mdns-browser/pull/1746))

- *(deps)* Lock file maintenance ([#1747](https://github.com/hrzlgnm/mdns-browser/pull/1747))

### Fixed

- *(void)* Use correct version outputs after refactoring ([#1745](https://github.com/hrzlgnm/mdns-browser/pull/1745))

### Maintenance

- *(ci)* Draft releases with latest tag reflected in tauri config ([#1738](https://github.com/hrzlgnm/mdns-browser/pull/1738))

## [1.0.4] - 2025-12-14 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.0.3...mdns-browser-v1.0.4)

### Maintenance

- *(ci)* Add missing actions write permissions ([#1737](https://github.com/hrzlgnm/mdns-browser/pull/1737))

## [1.0.3] - 2025-12-14 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.0.2...mdns-browser-v1.0.3)

### Maintenance

- *(ci)* Pass gh token to gh workflow run ([#1736](https://github.com/hrzlgnm/mdns-browser/pull/1736))

## [1.0.2] - 2025-12-14 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.0.1...mdns-browser-v1.0.2)

### Maintenance

- *(ci)* Trigger release drafter run after bumping the version ([#1735](https://github.com/hrzlgnm/mdns-browser/pull/1735))

## [1.0.1] - 2025-12-13 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v1.0.0...mdns-browser-v1.0.1)

### Added

- Show additional IP addresses hint ([#1734](https://github.com/hrzlgnm/mdns-browser/pull/1734))

### Dependencies

- *(deps)* Update hrzlgnm/actions action to v1.5.4 ([#1723](https://github.com/hrzlgnm/mdns-browser/pull/1723))

- *(deps)* Update hrzlgnm/actions action to v1.5.5 ([#1724](https://github.com/hrzlgnm/mdns-browser/pull/1724))

- *(deps)* Pin actions/labeler action to 634933e ([#1727](https://github.com/hrzlgnm/mdns-browser/pull/1727))

- *(deps)* Update tauri monorepo ([#1728](https://github.com/hrzlgnm/mdns-browser/pull/1728))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to ed6cc8a ([#1729](https://github.com/hrzlgnm/mdns-browser/pull/1729))

- *(deps)* Update anchore/scan-action action to v7.2.2 ([#1731](https://github.com/hrzlgnm/mdns-browser/pull/1731))

- *(deps)* Update anchore/sbom-action digest to 43a17d6 ([#1730](https://github.com/hrzlgnm/mdns-browser/pull/1730))

- *(deps)* Update github artifact actions (major) ([#1732](https://github.com/hrzlgnm/mdns-browser/pull/1732))

- *(deps)* Update hrzlgnm/actions action to v1.5.6 ([#1733](https://github.com/hrzlgnm/mdns-browser/pull/1733))

### Maintenance

- *(ci)* Migrate to maintained actions/labeler ([#1726](https://github.com/hrzlgnm/mdns-browser/pull/1726))

## [1.0.0] - 2025-12-06 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.28.1...mdns-browser-v1.0.0)

### Changed

- Add winget version badge ([#1705](https://github.com/hrzlgnm/mdns-browser/pull/1705))

- Add AUR version badge ([#1714](https://github.com/hrzlgnm/mdns-browser/pull/1714))

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 6450668 ([#1706](https://github.com/hrzlgnm/mdns-browser/pull/1706))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 17b99ea ([#1707](https://github.com/hrzlgnm/mdns-browser/pull/1707))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to ce0efdf ([#1708](https://github.com/hrzlgnm/mdns-browser/pull/1708))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to f5d88ca ([#1709](https://github.com/hrzlgnm/mdns-browser/pull/1709))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 415895b ([#1710](https://github.com/hrzlgnm/mdns-browser/pull/1710))

- *(deps)* Update softprops/action-gh-release digest to a06a81a ([#1711](https://github.com/hrzlgnm/mdns-browser/pull/1711))

- *(deps)* Update hrzlgnm/actions action to v1.5.1 ([#1713](https://github.com/hrzlgnm/mdns-browser/pull/1713))

- *(deps)* Update actions/checkout digest to 8e8c483 ([#1715](https://github.com/hrzlgnm/mdns-browser/pull/1715))

- *(deps)* Update hrzlgnm/actions action to v1.5.2 ([#1716](https://github.com/hrzlgnm/mdns-browser/pull/1716))

- *(deps)* Update rust crate log to v0.4.29 ([#1717](https://github.com/hrzlgnm/mdns-browser/pull/1717))

- *(deps)* Update hrzlgnm/actions action to v1.5.3 ([#1718](https://github.com/hrzlgnm/mdns-browser/pull/1718))

- *(deps)* Update actions/setup-java digest to f2beeb2 ([#1719](https://github.com/hrzlgnm/mdns-browser/pull/1719))

- *(deps)* Lock file maintenance ([#1720](https://github.com/hrzlgnm/mdns-browser/pull/1720))

- *(deps)* Update rust crate mdns-sd to v0.17.1 ([#1722](https://github.com/hrzlgnm/mdns-browser/pull/1722))

### Maintenance

- *(ci)* Update schedule to rerun CI to the middle of the month ([#1712](https://github.com/hrzlgnm/mdns-browser/pull/1712))

## [0.28.1] - 2025-12-01 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.28.0...mdns-browser-v0.28.1)

### Dependencies

- *(deps)* Lock file maintenance ([#1704](https://github.com/hrzlgnm/mdns-browser/pull/1704))

### Maintenance

- *(ci)* Fix missing sbom for android on publish ([#1703](https://github.com/hrzlgnm/mdns-browser/pull/1703))

## [0.28.0] - 2025-11-30 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.27.8...mdns-browser-v0.28.0)

### Changed

- *(copyright)* Add license headers ([#1691](https://github.com/hrzlgnm/mdns-browser/pull/1691))

- Move local crates into directory `crates` ([#1697](https://github.com/hrzlgnm/mdns-browser/pull/1697))

- Move packaging related directories to `packaging` ([#1700](https://github.com/hrzlgnm/mdns-browser/pull/1700))

- Move screenshots to docs/assets ([#1701](https://github.com/hrzlgnm/mdns-browser/pull/1701))

- Tweak coderabbit settings ([#1702](https://github.com/hrzlgnm/mdns-browser/pull/1702))

### Dependencies

- *(deps)* Update tauri monorepo ([#1688](https://github.com/hrzlgnm/mdns-browser/pull/1688))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 1dbe9e1 ([#1692](https://github.com/hrzlgnm/mdns-browser/pull/1692))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 561cb55 ([#1693](https://github.com/hrzlgnm/mdns-browser/pull/1693))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 0a6535c ([#1695](https://github.com/hrzlgnm/mdns-browser/pull/1695))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 8bc5efb ([#1694](https://github.com/hrzlgnm/mdns-browser/pull/1694))

- *(deps)* Update hrzlgnm/actions action to v1.4.0 ([#1696](https://github.com/hrzlgnm/mdns-browser/pull/1696))

- *(deps)* Update hrzlgnm/actions action to v1.5.0 ([#1698](https://github.com/hrzlgnm/mdns-browser/pull/1698))

### Maintenance

- *(ci)* Don't create and scan SBOM when not publishing ([#1699](https://github.com/hrzlgnm/mdns-browser/pull/1699))

## [0.27.8] - 2025-11-29 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.27.7...mdns-browser-v0.27.8)

### Fixed

- Add workaround --no-sign not working as expected ([#1687](https://github.com/hrzlgnm/mdns-browser/pull/1687))

## [0.27.7] - 2025-11-29 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.27.6...mdns-browser-v0.27.7)

### Changed

- Add feature request issue template ([#1665](https://github.com/hrzlgnm/mdns-browser/pull/1665))

- *(aur)* Disable signing when building the bundle artifacts ([#1670](https://github.com/hrzlgnm/mdns-browser/pull/1670))

- *(doc)* Update license year ([#1671](https://github.com/hrzlgnm/mdns-browser/pull/1671))

- Add license headers ([#1674](https://github.com/hrzlgnm/mdns-browser/pull/1674))

- Tweak typos settings ([#1679](https://github.com/hrzlgnm/mdns-browser/pull/1679))

- Hack to not ignore `.github/` directory ([#1683](https://github.com/hrzlgnm/mdns-browser/pull/1683))

### Dependencies

- *(deps)* Update anchore/scan-action action to v7.2.1 ([#1660](https://github.com/hrzlgnm/mdns-browser/pull/1660))

- *(deps)* Update rust crate leptos to v0.8.14 ([#1668](https://github.com/hrzlgnm/mdns-browser/pull/1668))

- *(deps)* Update swatinem/rust-cache digest to 779680d ([#1673](https://github.com/hrzlgnm/mdns-browser/pull/1673))

- *(deps)* Update crate-ci/typos action to v1.40.0 ([#1676](https://github.com/hrzlgnm/mdns-browser/pull/1676))

- *(deps)* Update hrzlgnm/actions action to v1.1.0 ([#1681](https://github.com/hrzlgnm/mdns-browser/pull/1681))

- *(deps)* Update rust crate serde_with to v3.16.1 ([#1682](https://github.com/hrzlgnm/mdns-browser/pull/1682))

- *(deps)* Update hrzlgnm/actions action to v1.2.2 ([#1684](https://github.com/hrzlgnm/mdns-browser/pull/1684))

- *(deps)* Update hrzlgnm/actions action to v1.3.0 ([#1685](https://github.com/hrzlgnm/mdns-browser/pull/1685))

- *(deps)* Lock file maintenance ([#1686](https://github.com/hrzlgnm/mdns-browser/pull/1686))

### Maintenance

- *(ci)* Update release drafter template and pr-labeler settings ([#1662](https://github.com/hrzlgnm/mdns-browser/pull/1662))

- *(ci)* Demote full changelog heading in release-drafter template ([#1663](https://github.com/hrzlgnm/mdns-browser/pull/1663))

- *(ci)* Align release drafter template with tagging schema ([#1664](https://github.com/hrzlgnm/mdns-browser/pull/1664))

- *(ci)* Rename reusable workflows for better clarity ([#1661](https://github.com/hrzlgnm/mdns-browser/pull/1661))

- *(ci)* Update rust-cache action configuration ([#1666](https://github.com/hrzlgnm/mdns-browser/pull/1666))

- *(ci)* Sync our winget-pkgs fork before updating ([#1667](https://github.com/hrzlgnm/mdns-browser/pull/1667))

- *(ci)* Refactor lint workflow into rustfmt and leptosfmt jobs ([#1669](https://github.com/hrzlgnm/mdns-browser/pull/1669))

- *(ci)* Handle removed or renamed Dockerfiles properly ([#1675](https://github.com/hrzlgnm/mdns-browser/pull/1675))

- *(ci)* Externalize docker workflow ([#1677](https://github.com/hrzlgnm/mdns-browser/pull/1677))

- *(ci)* Replace local typos workflow with external action ([#1680](https://github.com/hrzlgnm/mdns-browser/pull/1680))

## [0.27.6] - 2025-11-24 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.27.5...mdns-browser-v0.27.6)

### Changed

- Add badges for license and build status ([#1658](https://github.com/hrzlgnm/mdns-browser/pull/1658))

### Dependencies

- *(deps)* Update actions/checkout action to v6 ([#1639](https://github.com/hrzlgnm/mdns-browser/pull/1639))

- *(deps)* Update rust crate leptos to v0.8.13 ([#1647](https://github.com/hrzlgnm/mdns-browser/pull/1647))

- *(deps)* Pin dependencies ([#1648](https://github.com/hrzlgnm/mdns-browser/pull/1648))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 91adfd6 ([#1650](https://github.com/hrzlgnm/mdns-browser/pull/1650))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 15ee614 ([#1652](https://github.com/hrzlgnm/mdns-browser/pull/1652))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to f863756 ([#1651](https://github.com/hrzlgnm/mdns-browser/pull/1651))

- *(deps)* Update re-actors/alls-green digest to 2765efe ([#1656](https://github.com/hrzlgnm/mdns-browser/pull/1656))

- *(deps)* Lock file maintenance ([#1659](https://github.com/hrzlgnm/mdns-browser/pull/1659))

### Maintenance

- *(ci)* Enable caching of db when using anchore/scan-action ([#1641](https://github.com/hrzlgnm/mdns-browser/pull/1641))

- *(ci)* Ignore GHSA-wrw7-89jp-8q8g in grype scanning ([#1642](https://github.com/hrzlgnm/mdns-browser/pull/1642))

- *(ci)* Consolidate common sbom steps into a composite action ([#1644](https://github.com/hrzlgnm/mdns-browser/pull/1644))

- *(ci)* Rename desktop sbom step to align with android ([#1645](https://github.com/hrzlgnm/mdns-browser/pull/1645))

- *(ci)* Cleanup docker build workflow ([#1646](https://github.com/hrzlgnm/mdns-browser/pull/1646))

- *(ci)* Fix tagging of docker builds and add job names ([#1649](https://github.com/hrzlgnm/mdns-browser/pull/1649))

- *(ci)* Slimify workflows ([#1653](https://github.com/hrzlgnm/mdns-browser/pull/1653))

- *(ci)* Refactor to use re-actors/all-green ([#1655](https://github.com/hrzlgnm/mdns-browser/pull/1655))

## [0.27.5] - 2025-11-20 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.27.4...mdns-browser-v0.27.5)

### Changed

- *(aur)* Use another directory in lint step ([#1638](https://github.com/hrzlgnm/mdns-browser/pull/1638))

## [0.27.4] - 2025-11-20 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.27.3...mdns-browser-v0.27.4)

### Changed

- *(aur)* Install namcap for linting PKGBUILD ([#1621](https://github.com/hrzlgnm/mdns-browser/pull/1621))

- *(aur)* Only perform minimal checks in pull requests ([#1622](https://github.com/hrzlgnm/mdns-browser/pull/1622))

### Dependencies

- *(deps)* Lock file maintenance ([#1615](https://github.com/hrzlgnm/mdns-browser/pull/1615))

- *(deps)* Update rust crate clap to v4.5.52 ([#1619](https://github.com/hrzlgnm/mdns-browser/pull/1619))

- *(deps)* Update actions/checkout digest to 93cb6ef ([#1618](https://github.com/hrzlgnm/mdns-browser/pull/1618))

- *(deps)* Update anchore/sbom-action digest to fbfd9c6 ([#1625](https://github.com/hrzlgnm/mdns-browser/pull/1625))

- *(deps)* Update anchore/scan-action action to v7.2.0 ([#1627](https://github.com/hrzlgnm/mdns-browser/pull/1627))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 7a17003 ([#1629](https://github.com/hrzlgnm/mdns-browser/pull/1629))

- *(deps)* Update dependency cargo-nextest to v0.9.114 ([#1631](https://github.com/hrzlgnm/mdns-browser/pull/1631))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 55d821f ([#1628](https://github.com/hrzlgnm/mdns-browser/pull/1628))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 86a96fe ([#1630](https://github.com/hrzlgnm/mdns-browser/pull/1630))

- *(deps)* Update rust crate clap to v4.5.53 ([#1636](https://github.com/hrzlgnm/mdns-browser/pull/1636))

- *(deps)* Lock file maintenance ([#1637](https://github.com/hrzlgnm/mdns-browser/pull/1637))

### Maintenance

- *(ci)* Run tests with nextest runner ([#1617](https://github.com/hrzlgnm/mdns-browser/pull/1617))

- *(ci)* Run CI workflow once per month ([#1634](https://github.com/hrzlgnm/mdns-browser/pull/1634))

- *(ci)* Optimize change detection to not trigger unrelated jobs ([#1635](https://github.com/hrzlgnm/mdns-browser/pull/1635))

## [0.27.3] - 2025-11-16 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.27.2...mdns-browser-v0.27.3)

### Maintenance

- *(ci)* Create SBOM before building ([#1611](https://github.com/hrzlgnm/mdns-browser/pull/1611))

## [0.27.2] - 2025-11-16 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.27.1...mdns-browser-v0.27.2)

### Dependencies

- *(deps)* Pin anchore/scan-action action to 568b89d ([#1609](https://github.com/hrzlgnm/mdns-browser/pull/1609))

### Maintenance

- *(ci)* Filter changes more granulary ([#1610](https://github.com/hrzlgnm/mdns-browser/pull/1610))

## [0.27.1] - 2025-11-16 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.27.0...mdns-browser-v0.27.1)

### Changed

- *(desktop)* Prefer NSIS updater in latest.json ([#1603](https://github.com/hrzlgnm/mdns-browser/pull/1603))

## [0.27.0] - 2025-11-16 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.26.8...mdns-browser-v0.27.0)

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to bff59e7 ([#1596](https://github.com/hrzlgnm/mdns-browser/pull/1596))

### Maintenance

- *(ci)* Fix dependencies after name changes ([#1591](https://github.com/hrzlgnm/mdns-browser/pull/1591))

- *(ci)* Rename workflow file for better maintainability ([#1592](https://github.com/hrzlgnm/mdns-browser/pull/1592))

- *(ci)* Consolidate release logic with composite action ([#1593](https://github.com/hrzlgnm/mdns-browser/pull/1593))

- *(ci)* Only build platform specific if platform workflow changes ([#1599](https://github.com/hrzlgnm/mdns-browser/pull/1599))

- *(ci)* Create sbom for android ([#1598](https://github.com/hrzlgnm/mdns-browser/pull/1598))

## [0.26.8] - 2025-11-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.26.7...mdns-browser-v0.26.8)

### Maintenance

- *(ci)* Resolve an artifact name collision ([#1587](https://github.com/hrzlgnm/mdns-browser/pull/1587))

## [0.26.7] - 2025-11-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.26.6...mdns-browser-v0.26.7)

### Maintenance

- *(ci)* Fix conflict of asset checksums with source checksums ([#1586](https://github.com/hrzlgnm/mdns-browser/pull/1586))

## [0.26.5] - 2025-11-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.26.4...mdns-browser-v0.26.5)

### Changed

- *(aur)* Fix package options ([#1581](https://github.com/hrzlgnm/mdns-browser/pull/1581))

### Maintenance

- *(ci)* Build AUR package on AUR template changes ([#1582](https://github.com/hrzlgnm/mdns-browser/pull/1582))

- *(ci)* Refactor publishing ([#1584](https://github.com/hrzlgnm/mdns-browser/pull/1584))

## [0.26.4] - 2025-11-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.26.3...mdns-browser-v0.26.4)

### Changed

- *(aur)* Build mdns-browser without bundling ([#1580](https://github.com/hrzlgnm/mdns-browser/pull/1580))

## [0.26.3] - 2025-11-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.26.2...mdns-browser-v0.26.3)

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 5f85072 ([#1576](https://github.com/hrzlgnm/mdns-browser/pull/1576))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 6752f84 ([#1578](https://github.com/hrzlgnm/mdns-browser/pull/1578))

### Maintenance

- *(ci)* Only build changed dockerfiles in pull requests ([#1577](https://github.com/hrzlgnm/mdns-browser/pull/1577))

## [0.26.2] - 2025-11-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.26.1...mdns-browser-v0.26.2)

### Changed

- *(aur)* Enable default binary stripping in mdns-browser-bin package ([#1574](https://github.com/hrzlgnm/mdns-browser/pull/1574))

### Dependencies

- *(deps)* Update ubuntu:latest docker digest to c35e29c ([#1573](https://github.com/hrzlgnm/mdns-browser/pull/1573))

## [0.26.1] - 2025-11-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.26.0...mdns-browser-v0.26.1)

### Maintenance

- *(ci)* Move android specific steps after rust steps ([#1572](https://github.com/hrzlgnm/mdns-browser/pull/1572))

## [0.26.0] - 2025-11-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.25.8...mdns-browser-v0.26.0)

### Changed

- Update updater endpoints ([#1571](https://github.com/hrzlgnm/mdns-browser/pull/1571))

### Dependencies

- *(deps)* Update crate-ci/typos action to v1.39.1 ([#1565](https://github.com/hrzlgnm/mdns-browser/pull/1565))

- *(deps)* Update crate-ci/typos action to v1.39.2 ([#1566](https://github.com/hrzlgnm/mdns-browser/pull/1566))

- *(deps)* Update tauri monorepo ([#1567](https://github.com/hrzlgnm/mdns-browser/pull/1567))

- *(deps)* Update ubuntu:latest docker digest to e96e81f ([#1568](https://github.com/hrzlgnm/mdns-browser/pull/1568))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 1cc911e ([#1569](https://github.com/hrzlgnm/mdns-browser/pull/1569))

- *(deps)* Update rust crate serde_with to v3.16.0 ([#1570](https://github.com/hrzlgnm/mdns-browser/pull/1570))

## [0.25.8] - 2025-11-12 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.25.7...mdns-browser-v0.25.8)

### Maintenance

- *(ci)* Fix conditional `sccache` ([#1562](https://github.com/hrzlgnm/mdns-browser/pull/1562))

## [0.25.7] - 2025-11-12 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.25.6...mdns-browser-v0.25.7)

### Dependencies

- *(deps)* Update tauri-apps/tauri-action action to v0.6.0 ([#1561](https://github.com/hrzlgnm/mdns-browser/pull/1561))

### Maintenance

- *(ci)* Fix passing caching flags ([#1560](https://github.com/hrzlgnm/mdns-browser/pull/1560))

## [0.25.6] - 2025-11-12 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.25.5...mdns-browser-v0.25.6)

### Maintenance

- *(ci)* Handle enabling `sccache` correctly ([#1559](https://github.com/hrzlgnm/mdns-browser/pull/1559))

## [0.25.5] - 2025-11-12 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.25.4...mdns-browser-v0.25.5)

### Dependencies

- *(deps)* Update softprops/action-gh-release digest to 5be0e66 ([#1544](https://github.com/hrzlgnm/mdns-browser/pull/1544))

- *(deps)* Update dependency cargo-auditable to v0.7.2 ([#1545](https://github.com/hrzlgnm/mdns-browser/pull/1545))

- *(deps)* Update dependency tauri-cli to v2.9.4 ([#1546](https://github.com/hrzlgnm/mdns-browser/pull/1546))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 2291d7e ([#1547](https://github.com/hrzlgnm/mdns-browser/pull/1547))

- *(deps)* Lock file maintenance ([#1548](https://github.com/hrzlgnm/mdns-browser/pull/1548))

- *(deps)* Pin dependencies ([#1553](https://github.com/hrzlgnm/mdns-browser/pull/1553))

- *(deps)* Update actions/checkout action to v5 ([#1554](https://github.com/hrzlgnm/mdns-browser/pull/1554))

### Maintenance

- *(ci)* Refactor CI into a single workflow ([#1550](https://github.com/hrzlgnm/mdns-browser/pull/1550))

- *(ci)* Always run typos regardless of changes ([#1555](https://github.com/hrzlgnm/mdns-browser/pull/1555))

- *(ci)* Filter changes more explicitly and fix caching ([#1556](https://github.com/hrzlgnm/mdns-browser/pull/1556))

- *(ci)* Enable sccache when running clippy ([#1557](https://github.com/hrzlgnm/mdns-browser/pull/1557))

- *(ci)* Rename publish workflows for better clarity ([#1558](https://github.com/hrzlgnm/mdns-browser/pull/1558))

## [0.25.4] - 2025-11-07 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.25.3...mdns-browser-v0.25.4)

### Maintenance

- *(ci)* Update bump version workflow ([#1541](https://github.com/hrzlgnm/mdns-browser/pull/1541))

- *(ci)* Update bump version workflow ([#1543](https://github.com/hrzlgnm/mdns-browser/pull/1543))

## [0.25.3] - 2025-11-07 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.25.2...mdns-browser-v0.25.3)

### Dependencies

- *(deps)* Update dependency tauri-cli to v2.9.3 ([#1522](https://github.com/hrzlgnm/mdns-browser/pull/1522))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 6574041 ([#1523](https://github.com/hrzlgnm/mdns-browser/pull/1523))

- *(deps)* Lock file maintenance ([#1528](https://github.com/hrzlgnm/mdns-browser/pull/1528))

- *(deps)* Lock file maintenance ([#1535](https://github.com/hrzlgnm/mdns-browser/pull/1535))

- *(deps)* Update rust crate mdns-sd to 0.17 ([#1537](https://github.com/hrzlgnm/mdns-browser/pull/1537))

### Maintenance

- *(ci)* Use composite actions to deduplicate workflows ([#1525](https://github.com/hrzlgnm/mdns-browser/pull/1525))

- *(ci)* Run in bash shell ([#1530](https://github.com/hrzlgnm/mdns-browser/pull/1530))

- *(ci)* Temporarily disable weekly lockfile maintenance ([#1531](https://github.com/hrzlgnm/mdns-browser/pull/1531))

- *(ci)* Remove publish only from step extract android signing key ([#1536](https://github.com/hrzlgnm/mdns-browser/pull/1536))

## [0.25.2] - 2025-11-03 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.25.1...mdns-browser-v0.25.2)

### Changed

- Create tasks for zed ([#1515](https://github.com/hrzlgnm/mdns-browser/pull/1515))

### Dependencies

- *(deps)* Update crate-ci/typos action to v1.39.0 ([#1510](https://github.com/hrzlgnm/mdns-browser/pull/1510))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to c188270 ([#1511](https://github.com/hrzlgnm/mdns-browser/pull/1511))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 41b291e ([#1512](https://github.com/hrzlgnm/mdns-browser/pull/1512))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 59ee625 ([#1514](https://github.com/hrzlgnm/mdns-browser/pull/1514))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to ec0b505 ([#1513](https://github.com/hrzlgnm/mdns-browser/pull/1513))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to bf51a3b ([#1516](https://github.com/hrzlgnm/mdns-browser/pull/1516))

### Maintenance

- *(ci)* Run tests in separate job ([#1517](https://github.com/hrzlgnm/mdns-browser/pull/1517))

- *(ci)* Add comment to schedule ([#1518](https://github.com/hrzlgnm/mdns-browser/pull/1518))

- *(ci)* Run tests on push ([#1519](https://github.com/hrzlgnm/mdns-browser/pull/1519))

- *(ci)* Add building and publishing of un-bundled executables ([#1521](https://github.com/hrzlgnm/mdns-browser/pull/1521))

## [0.25.1] - 2025-10-30 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.25.0...mdns-browser-v0.25.1)

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-ubuntu-builder:v1 docker digest to 06bb8f7 ([#1508](https://github.com/hrzlgnm/mdns-browser/pull/1508))

### Maintenance

- *(ci)* Add unzip to ubuntu builder dependencies ([#1507](https://github.com/hrzlgnm/mdns-browser/pull/1507))

## [0.25.0] - 2025-10-30 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.24.10...mdns-browser-v0.25.0)

### Changed

- *(aur)* Fixup artifact names in AUR update workflow ([#1475](https://github.com/hrzlgnm/mdns-browser/pull/1475))

- *(coderabbit)* Disable docstring check ([#1481](https://github.com/hrzlgnm/mdns-browser/pull/1481))

- *(ubuntu-builder)* Add missing dependencies ([#1487](https://github.com/hrzlgnm/mdns-browser/pull/1487))

- *(ocd)* Reorder matrix definitions and update job names ([#1502](https://github.com/hrzlgnm/mdns-browser/pull/1502))

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 893e7ef ([#1477](https://github.com/hrzlgnm/mdns-browser/pull/1477))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to ba36980 ([#1478](https://github.com/hrzlgnm/mdns-browser/pull/1478))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to a6886bd ([#1479](https://github.com/hrzlgnm/mdns-browser/pull/1479))

- *(deps)* Update rust crate tauri-plugin-clipboard-manager to v2.3.1 ([#1482](https://github.com/hrzlgnm/mdns-browser/pull/1482))

- *(deps)* Update rust crate tauri-plugin-opener to v2.5.1 ([#1483](https://github.com/hrzlgnm/mdns-browser/pull/1483))

- *(deps)* Pin ubuntu docker tag to 66460d5 ([#1485](https://github.com/hrzlgnm/mdns-browser/pull/1485))

- *(deps)* Lock file maintenance ([#1493](https://github.com/hrzlgnm/mdns-browser/pull/1493))

- *(deps)* Update rust crate tauri-plugin-log to v2.7.1 ([#1495](https://github.com/hrzlgnm/mdns-browser/pull/1495))

- *(deps)* Update rust crate tauri-plugin-clipboard-manager to v2.3.2 ([#1494](https://github.com/hrzlgnm/mdns-browser/pull/1494))

- *(deps)* Update rust crate tauri-plugin-opener to v2.5.2 ([#1496](https://github.com/hrzlgnm/mdns-browser/pull/1496))

- *(deps)* Update rust crate leptos to v0.8.12 ([#1499](https://github.com/hrzlgnm/mdns-browser/pull/1499))

- *(deps)* Update tauri monorepo to v2.9.2 ([#1504](https://github.com/hrzlgnm/mdns-browser/pull/1504))

- *(deps)* Update rust crate clap to v4.5.51 ([#1503](https://github.com/hrzlgnm/mdns-browser/pull/1503))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 2dd8706 ([#1505](https://github.com/hrzlgnm/mdns-browser/pull/1505))

- *(deps)* Update rust crate mdns-sd to 0.16 ([#1506](https://github.com/hrzlgnm/mdns-browser/pull/1506))

### Maintenance

- *(ci)* Remove linting in publish workflow ([#1473](https://github.com/hrzlgnm/mdns-browser/pull/1473))

- *(ci)* Winget: Fix url generation after artifact name change ([#1474](https://github.com/hrzlgnm/mdns-browser/pull/1474))

- *(ci)* Update workflows from ubuntu-24.04 to use ubuntu-latest ([#1480](https://github.com/hrzlgnm/mdns-browser/pull/1480))

- *(ci)* Add ubuntu builder docker image ([#1484](https://github.com/hrzlgnm/mdns-browser/pull/1484))

- *(ci)* Use ubuntu builder docker image for lint steps ([#1486](https://github.com/hrzlgnm/mdns-browser/pull/1486))

- *(ci)* Also build docker images in PR on updates ([#1488](https://github.com/hrzlgnm/mdns-browser/pull/1488))

- *(ci)* Also use ubuntu builder in desktop build workflow ([#1489](https://github.com/hrzlgnm/mdns-browser/pull/1489))

- *(ci)* Run clippy with multiple targets ([#1490](https://github.com/hrzlgnm/mdns-browser/pull/1490))

- *(ci)* Run clippy with multiple targets ([#1498](https://github.com/hrzlgnm/mdns-browser/pull/1498))

- *(ci)* Consolidate rust caches ([#1501](https://github.com/hrzlgnm/mdns-browser/pull/1501))

## [0.24.10] - 2025-10-26 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.24.9...mdns-browser-v0.24.10)

### Maintenance

- *(ci)* Tweak bump version workflow ([#1472](https://github.com/hrzlgnm/mdns-browser/pull/1472))

## [0.24.9] - 2025-10-26 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.24.8...mdns-browser-v0.24.9)

### Dependencies

- *(deps)* Update dependency cargo-auditable to v0.7.1 ([#1455](https://github.com/hrzlgnm/mdns-browser/pull/1455))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 5c4d66b ([#1456](https://github.com/hrzlgnm/mdns-browser/pull/1456))

- *(deps)* Lock file maintenance ([#1457](https://github.com/hrzlgnm/mdns-browser/pull/1457))

- *(deps)* Update rust crate clap to v4.5.50 ([#1458](https://github.com/hrzlgnm/mdns-browser/pull/1458))

- *(deps)* Update archlinux:base-devel docker digest to 943bdad ([#1460](https://github.com/hrzlgnm/mdns-browser/pull/1460))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to d96ab51 ([#1461](https://github.com/hrzlgnm/mdns-browser/pull/1461))

- *(deps)* Update rust crate serde_with to v3.15.1 ([#1462](https://github.com/hrzlgnm/mdns-browser/pull/1462))

- *(deps)* Update tauri monorepo ([#1459](https://github.com/hrzlgnm/mdns-browser/pull/1459))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 06475a2 ([#1463](https://github.com/hrzlgnm/mdns-browser/pull/1463))

- *(deps)* Update anchore/sbom-action digest to 8e94d75 ([#1464](https://github.com/hrzlgnm/mdns-browser/pull/1464))

- *(deps)* Update rust crate leptos to v0.8.11 ([#1465](https://github.com/hrzlgnm/mdns-browser/pull/1465))

- *(deps)* Update github artifact actions (major) ([#1467](https://github.com/hrzlgnm/mdns-browser/pull/1467))

- *(deps)* Lock file maintenance ([#1468](https://github.com/hrzlgnm/mdns-browser/pull/1468))

- *(deps)* Update tauri-apps/tauri-action action to v0.5.24 ([#1469](https://github.com/hrzlgnm/mdns-browser/pull/1469))

### Maintenance

- *(ci)* Lint in own separate job ([#1470](https://github.com/hrzlgnm/mdns-browser/pull/1470))

## [0.24.8] - 2025-10-17 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.24.7...mdns-browser-v0.24.8)

### Maintenance

- *(ci)* Compress windows debug symbols ([#1453](https://github.com/hrzlgnm/mdns-browser/pull/1453))

- *(ci)* Don't publish unused sha512 checksums ([#1454](https://github.com/hrzlgnm/mdns-browser/pull/1454))

## [0.24.7] - 2025-10-17 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.24.6...mdns-browser-v0.24.7)

### Changed

- Simplify `nvidia` or `nouveau` detection ([#1452](https://github.com/hrzlgnm/mdns-browser/pull/1452))

## [0.24.6] - 2025-10-17 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.24.5...mdns-browser-v0.24.6)

### Changed

- *(aur)* Add cargo tests and uncomment CFLAGS export ([#1449](https://github.com/hrzlgnm/mdns-browser/pull/1449))

- *(aur)* Disable fail-fast option ([#1450](https://github.com/hrzlgnm/mdns-browser/pull/1450))

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 950538e ([#1447](https://github.com/hrzlgnm/mdns-browser/pull/1447))

### Fixed

- Enable the workaround for nvidia also when running in wayland ([#1451](https://github.com/hrzlgnm/mdns-browser/pull/1451))

## [0.24.5] - 2025-10-16 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.24.4...mdns-browser-v0.24.5)

### Added

- *(aur)* Use packages instead of cargo-install for most dependencies except tauri-cli ([#1445](https://github.com/hrzlgnm/mdns-browser/pull/1445))

### Dependencies

- *(deps)* Update rust crate regex to v1.12.1 ([#1436](https://github.com/hrzlgnm/mdns-browser/pull/1436))

- *(deps)* Update softprops/action-gh-release digest to 6da8fa9 ([#1437](https://github.com/hrzlgnm/mdns-browser/pull/1437))

- *(deps)* Lock file maintenance ([#1438](https://github.com/hrzlgnm/mdns-browser/pull/1438))

- *(deps)* Update rust crate regex to v1.12.2 ([#1440](https://github.com/hrzlgnm/mdns-browser/pull/1440))

- *(deps)* Update rust crate clap to v4.5.49 ([#1439](https://github.com/hrzlgnm/mdns-browser/pull/1439))

- *(deps)* Update archlinux:base-devel docker digest to 87a967f ([#1441](https://github.com/hrzlgnm/mdns-browser/pull/1441))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to dae2f6b ([#1442](https://github.com/hrzlgnm/mdns-browser/pull/1442))

- *(deps)* Update rust crate tokio to v1.48.0 ([#1443](https://github.com/hrzlgnm/mdns-browser/pull/1443))

- *(deps)* Update anchore/sbom-action digest to d8a2c01 ([#1444](https://github.com/hrzlgnm/mdns-browser/pull/1444))

- *(deps)* Update anchore/sbom-action digest to aa0e114 ([#1446](https://github.com/hrzlgnm/mdns-browser/pull/1446))

## [0.24.4] - 2025-10-09 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.24.3...mdns-browser-v0.24.4)

### Fixed

- *(void-packaging)* Update webkit2gtk dependencies ([#1434](https://github.com/hrzlgnm/mdns-browser/pull/1434))

## [0.24.3] - 2025-10-09 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.24.2...mdns-browser-v0.24.3)

### Dependencies

- *(deps)* Update crate-ci/typos action to v1.36.3 ([#1411](https://github.com/hrzlgnm/mdns-browser/pull/1411))

- *(deps)* Update archlinux:base-devel docker digest to 5d95edc ([#1412](https://github.com/hrzlgnm/mdns-browser/pull/1412))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 4aa2b44 ([#1413](https://github.com/hrzlgnm/mdns-browser/pull/1413))

- *(deps)* Update crate-ci/typos action to v1.37.0 ([#1414](https://github.com/hrzlgnm/mdns-browser/pull/1414))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to d39c60f ([#1415](https://github.com/hrzlgnm/mdns-browser/pull/1415))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 0c79c04 ([#1416](https://github.com/hrzlgnm/mdns-browser/pull/1416))

- *(deps)* Update crate-ci/typos action to v1.37.1 ([#1418](https://github.com/hrzlgnm/mdns-browser/pull/1418))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to e85211c ([#1417](https://github.com/hrzlgnm/mdns-browser/pull/1417))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 5199629 ([#1419](https://github.com/hrzlgnm/mdns-browser/pull/1419))

- *(deps)* Update crate-ci/typos action to v1.37.2 ([#1420](https://github.com/hrzlgnm/mdns-browser/pull/1420))

- *(deps)* Update archlinux:base-devel docker digest to b380991 ([#1421](https://github.com/hrzlgnm/mdns-browser/pull/1421))

- *(deps)* Update crate-ci/typos action to v1.38.0 ([#1422](https://github.com/hrzlgnm/mdns-browser/pull/1422))

- *(deps)* Update softprops/action-gh-release digest to aec2ec5 ([#1424](https://github.com/hrzlgnm/mdns-browser/pull/1424))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 6078a61 ([#1423](https://github.com/hrzlgnm/mdns-browser/pull/1423))

- *(deps)* Update crate-ci/typos action to v1.38.1 ([#1426](https://github.com/hrzlgnm/mdns-browser/pull/1426))

- *(deps)* Update archlinux:base-devel docker digest to 06ab929 ([#1427](https://github.com/hrzlgnm/mdns-browser/pull/1427))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 449af96 ([#1428](https://github.com/hrzlgnm/mdns-browser/pull/1428))

- *(deps)* Update rust crate regex to v1.11.3 ([#1430](https://github.com/hrzlgnm/mdns-browser/pull/1430))

- *(deps)* Update rust crate leptos to v0.8.10 ([#1429](https://github.com/hrzlgnm/mdns-browser/pull/1429))

- *(deps)* Update rust crate serde_with to v3.15.0 ([#1433](https://github.com/hrzlgnm/mdns-browser/pull/1433))

- *(deps)* Update rust crate thiserror to v2.0.17 ([#1432](https://github.com/hrzlgnm/mdns-browser/pull/1432))

- *(deps)* Update rust crate serde to v1.0.228 ([#1431](https://github.com/hrzlgnm/mdns-browser/pull/1431))

## [0.24.2] - 2025-09-23 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.24.1...mdns-browser-v0.24.2)

### Fixed

- Use Memo for dead state with try_get default `true` ([#1410](https://github.com/hrzlgnm/mdns-browser/pull/1410))

## [0.24.1] - 2025-09-23 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.24.0...mdns-browser-v0.24.1)

### Dependencies

- *(deps)* Update rust crate serde_json to v1.0.144 ([#1394](https://github.com/hrzlgnm/mdns-browser/pull/1394))

- *(deps)* Update rust crate serde_json to v1.0.145 ([#1395](https://github.com/hrzlgnm/mdns-browser/pull/1395))

- *(deps)* Update rust crate serde to v1.0.223 ([#1393](https://github.com/hrzlgnm/mdns-browser/pull/1393))

- *(deps)* Lock file maintenance ([#1396](https://github.com/hrzlgnm/mdns-browser/pull/1396))

- *(deps)* Update rust crate tauri-plugin-opener to v2.5.0 ([#1397](https://github.com/hrzlgnm/mdns-browser/pull/1397))

- *(deps)* Update anchore/sbom-action digest to f8bdd1d ([#1398](https://github.com/hrzlgnm/mdns-browser/pull/1398))

- *(deps)* Update archlinux:base-devel docker digest to 9019fd8 ([#1399](https://github.com/hrzlgnm/mdns-browser/pull/1399))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to d5c6d20 ([#1400](https://github.com/hrzlgnm/mdns-browser/pull/1400))

- *(deps)* Update rust crate serde to v1.0.225 ([#1401](https://github.com/hrzlgnm/mdns-browser/pull/1401))

- *(deps)* Update rust crate leptos to v0.8.9 ([#1402](https://github.com/hrzlgnm/mdns-browser/pull/1402))

- *(deps)* Update rust crate clap to v4.5.48 ([#1403](https://github.com/hrzlgnm/mdns-browser/pull/1403))

- *(deps)* Update rust crate serde_with to v3.14.1 ([#1404](https://github.com/hrzlgnm/mdns-browser/pull/1404))

- *(deps)* Update rust crate serde to v1.0.226 ([#1405](https://github.com/hrzlgnm/mdns-browser/pull/1405))

- *(deps)* Lock file maintenance ([#1406](https://github.com/hrzlgnm/mdns-browser/pull/1406))

- *(deps)* Update archlinux:base-devel docker digest to 0589aa8 ([#1407](https://github.com/hrzlgnm/mdns-browser/pull/1407))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 5d1f45d ([#1408](https://github.com/hrzlgnm/mdns-browser/pull/1408))

## [0.24.0] - 2025-09-10 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.23.1...mdns-browser-v0.24.0)

### Added

- Increase mDNS-Browser window width to 1615 ([#1392](https://github.com/hrzlgnm/mdns-browser/pull/1392))

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to 52caef7 ([#1390](https://github.com/hrzlgnm/mdns-browser/pull/1390))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 393a4f4 ([#1391](https://github.com/hrzlgnm/mdns-browser/pull/1391))

## [0.23.1] - 2025-09-08 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.23.0...mdns-browser-v0.23.1)

### Dependencies

- *(deps)* Update rust crate tauri-plugin-log to v2.7.0 ([#1379](https://github.com/hrzlgnm/mdns-browser/pull/1379))

- *(deps)* Update crate-ci/typos action to v1.36.0 ([#1378](https://github.com/hrzlgnm/mdns-browser/pull/1378))

- *(deps)* Update rust crate clap to v4.5.47 ([#1380](https://github.com/hrzlgnm/mdns-browser/pull/1380))

- *(deps)* Update crate-ci/typos action to v1.36.1 ([#1381](https://github.com/hrzlgnm/mdns-browser/pull/1381))

- *(deps)* Update rust crate log to v0.4.28 ([#1382](https://github.com/hrzlgnm/mdns-browser/pull/1382))

- *(deps)* Update actions/github-script action to v8 ([#1384](https://github.com/hrzlgnm/mdns-browser/pull/1384))

- *(deps)* Update crate-ci/typos action to v1.36.2 ([#1383](https://github.com/hrzlgnm/mdns-browser/pull/1383))

- *(deps)* Update rust crate mdns-sd to v0.15.1 ([#1385](https://github.com/hrzlgnm/mdns-browser/pull/1385))

- *(deps)* Update softprops/action-gh-release digest to 6cbd405 ([#1386](https://github.com/hrzlgnm/mdns-browser/pull/1386))

- *(deps)* Lock file maintenance ([#1387](https://github.com/hrzlgnm/mdns-browser/pull/1387))

- *(deps)* Update rust crate tauri-plugin-opener to v2.5.0 ([#1388](https://github.com/hrzlgnm/mdns-browser/pull/1388))

- *(deps)* Update rust crate chrono to v0.4.42 ([#1389](https://github.com/hrzlgnm/mdns-browser/pull/1389))

## [0.23.0] - 2025-09-02 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.22.3...mdns-browser-v0.23.0)

### Dependencies

- *(deps)* Update crate-ci/typos action to v1.35.8 ([#1376](https://github.com/hrzlgnm/mdns-browser/pull/1376))

### Fixed

- Ensure details dialog close button is visible with long titles ([#1377](https://github.com/hrzlgnm/mdns-browser/pull/1377))

## [0.22.3] - 2025-09-01 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.22.2...mdns-browser-v0.22.3)

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to 925a18f ([#1339](https://github.com/hrzlgnm/mdns-browser/pull/1339))

- *(deps)* Update tauri monorepo ([#1340](https://github.com/hrzlgnm/mdns-browser/pull/1340))

- *(deps)* Update crate-ci/typos action to v1.35.5 ([#1341](https://github.com/hrzlgnm/mdns-browser/pull/1341))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 05267a7 ([#1342](https://github.com/hrzlgnm/mdns-browser/pull/1342))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 3648ac5 ([#1343](https://github.com/hrzlgnm/mdns-browser/pull/1343))

- *(deps)* Update rust crate serde_json to v1.0.143 ([#1344](https://github.com/hrzlgnm/mdns-browser/pull/1344))

- *(deps)* Update rust crate tauri to v2.8.2 ([#1345](https://github.com/hrzlgnm/mdns-browser/pull/1345))

- *(deps)* Update rust crate thiserror to v2.0.16 ([#1346](https://github.com/hrzlgnm/mdns-browser/pull/1346))

- *(deps)* Update rust crate tauri-plugin-opener to v2.5.0 ([#1347](https://github.com/hrzlgnm/mdns-browser/pull/1347))

- *(deps)* Update rust crate mdns-sd to v0.14.1 ([#1348](https://github.com/hrzlgnm/mdns-browser/pull/1348))

- *(deps)* Update actions/setup-java action to v5 ([#1349](https://github.com/hrzlgnm/mdns-browser/pull/1349))

- *(deps)* Update baptiste0928/cargo-install digest to b687c65 ([#1350](https://github.com/hrzlgnm/mdns-browser/pull/1350))

- *(deps)* Update rust crate regex to v1.11.2 ([#1351](https://github.com/hrzlgnm/mdns-browser/pull/1351))

- *(deps)* Update tauri monorepo ([#1352](https://github.com/hrzlgnm/mdns-browser/pull/1352))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 6829a82 ([#1353](https://github.com/hrzlgnm/mdns-browser/pull/1353))

- *(deps)* Lock file maintenance ([#1354](https://github.com/hrzlgnm/mdns-browser/pull/1354))

- *(deps)* Update rust crate tauri-plugin-opener to v2.5.0 ([#1355](https://github.com/hrzlgnm/mdns-browser/pull/1355))

- *(deps)* Update tauri-apps/tauri-action action to v0.5.23 ([#1356](https://github.com/hrzlgnm/mdns-browser/pull/1356))

- *(deps)* Update tauri monorepo ([#1357](https://github.com/hrzlgnm/mdns-browser/pull/1357))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to c9eb74f ([#1358](https://github.com/hrzlgnm/mdns-browser/pull/1358))

- *(deps)* Update rust crate leptos to v0.8.7 ([#1360](https://github.com/hrzlgnm/mdns-browser/pull/1360))

- *(deps)* Update archlinux:base-devel docker digest to 8ccc930 ([#1359](https://github.com/hrzlgnm/mdns-browser/pull/1359))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to b626009 ([#1361](https://github.com/hrzlgnm/mdns-browser/pull/1361))

- *(deps)* Update rust crate clap to v4.5.46 ([#1362](https://github.com/hrzlgnm/mdns-browser/pull/1362))

- *(deps)* Update rust crate leptos to v0.8.8 ([#1363](https://github.com/hrzlgnm/mdns-browser/pull/1363))

- *(deps)* Update crate-ci/typos action to v1.35.6 ([#1364](https://github.com/hrzlgnm/mdns-browser/pull/1364))

- *(deps)* Update actions/attest-build-provenance action to v3 ([#1365](https://github.com/hrzlgnm/mdns-browser/pull/1365))

- *(deps)* Update actions/attest-sbom action to v3 ([#1366](https://github.com/hrzlgnm/mdns-browser/pull/1366))

- *(deps)* Update crate-ci/typos action to v1.35.7 ([#1367](https://github.com/hrzlgnm/mdns-browser/pull/1367))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 01a1ace ([#1369](https://github.com/hrzlgnm/mdns-browser/pull/1369))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to dac640d ([#1368](https://github.com/hrzlgnm/mdns-browser/pull/1368))

- *(deps)* Update rust crate mdns-sd to 0.15 ([#1370](https://github.com/hrzlgnm/mdns-browser/pull/1370))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 801b119 ([#1371](https://github.com/hrzlgnm/mdns-browser/pull/1371))

- *(deps)* Update tauri monorepo ([#1372](https://github.com/hrzlgnm/mdns-browser/pull/1372))

- *(deps)* Lock file maintenance ([#1373](https://github.com/hrzlgnm/mdns-browser/pull/1373))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to a3625dd ([#1374](https://github.com/hrzlgnm/mdns-browser/pull/1374))

- *(deps)* Update rust crate tauri-plugin-opener to v2.5.0 ([#1375](https://github.com/hrzlgnm/mdns-browser/pull/1375))

## [0.22.2] - 2025-08-18 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.22.1...mdns-browser-v0.22.2)

### Added

- Restructure details dialog: split header, add close button ([#1337](https://github.com/hrzlgnm/mdns-browser/pull/1337))

### Dependencies

- *(deps)* Update rust crate thiserror to v2.0.15 ([#1334](https://github.com/hrzlgnm/mdns-browser/pull/1334))

- *(deps)* Lock file maintenance ([#1335](https://github.com/hrzlgnm/mdns-browser/pull/1335))

- *(deps)* Update rust crate tauri-plugin-opener to v2.4.0 ([#1336](https://github.com/hrzlgnm/mdns-browser/pull/1336))

## [0.22.1] - 2025-08-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.22.0...mdns-browser-v0.22.1)

### Added

- Refactor BackTop scroll handling to be smooth and passive ([#1332](https://github.com/hrzlgnm/mdns-browser/pull/1332))

### Dependencies

- *(deps)* Update anchore/sbom-action digest to da167ea ([#1331](https://github.com/hrzlgnm/mdns-browser/pull/1331))

## [0.22.0] - 2025-08-13 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.21.10...mdns-browser-v0.22.0)

### Added

- Add BackTop  component, wire into app, add CSS ([#1327](https://github.com/hrzlgnm/mdns-browser/pull/1327))

## [0.21.10] - 2025-08-12 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.21.9...mdns-browser-v0.21.10)

### Added

- Enumerate_mdns_incapable_interfaces: skip loopback on Linux/Windows ([#1323](https://github.com/hrzlgnm/mdns-browser/pull/1323))

### Changed

- Add responsive viewport meta tag to index.html ([#1326](https://github.com/hrzlgnm/mdns-browser/pull/1326))

### Dependencies

- *(deps)* Update rust crate thiserror to v2.0.14 ([#1322](https://github.com/hrzlgnm/mdns-browser/pull/1322))

- *(deps)* Update crate-ci/typos action to v1.35.4 ([#1324](https://github.com/hrzlgnm/mdns-browser/pull/1324))

- *(deps)* Update rust crate clap to v4.5.45 ([#1325](https://github.com/hrzlgnm/mdns-browser/pull/1325))

## [0.21.9] - 2025-08-11 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.21.8...mdns-browser-v0.21.9)

### Changed

- Switch mdns-sd to crates.io 0.14 in src-tauri/Cargo.toml ([#1310](https://github.com/hrzlgnm/mdns-browser/pull/1310))

### Dependencies

- *(deps)* Lock file maintenance ([#1309](https://github.com/hrzlgnm/mdns-browser/pull/1309))

- *(deps)* Update rust crate tauri-plugin-opener to v2.4.0 ([#1311](https://github.com/hrzlgnm/mdns-browser/pull/1311))

- *(deps)* Update actions/checkout digest to 08eba0b ([#1312](https://github.com/hrzlgnm/mdns-browser/pull/1312))

- *(deps)* Update actions/checkout action to v5 ([#1314](https://github.com/hrzlgnm/mdns-browser/pull/1314))

- *(deps)* Update archlinux:base-devel docker digest to 92a0740 ([#1317](https://github.com/hrzlgnm/mdns-browser/pull/1317))

- *(deps)* Update rust crate clap to v4.5.44 ([#1318](https://github.com/hrzlgnm/mdns-browser/pull/1318))

- *(deps)* Update rust crate thiserror to v2.0.13 ([#1320](https://github.com/hrzlgnm/mdns-browser/pull/1320))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 3e11dc3 ([#1321](https://github.com/hrzlgnm/mdns-browser/pull/1321))

### Fixed

- Tweak layout on mobile so top controls are usable again ([#1315](https://github.com/hrzlgnm/mdns-browser/pull/1315))

## [0.21.8] - 2025-08-10 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.21.7...mdns-browser-v0.21.8)

### Changed

- Update mdns_sd API usage ([#1308](https://github.com/hrzlgnm/mdns-browser/pull/1308))

### Dependencies

- *(deps)* Update rust crate clap to v4.5.42 ([#1291](https://github.com/hrzlgnm/mdns-browser/pull/1291))

- *(deps)* Update rust crate serde_json to v1.0.142 ([#1293](https://github.com/hrzlgnm/mdns-browser/pull/1293))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 2b8e6a2 ([#1295](https://github.com/hrzlgnm/mdns-browser/pull/1295))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 4995b89 ([#1294](https://github.com/hrzlgnm/mdns-browser/pull/1294))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 4553217 ([#1296](https://github.com/hrzlgnm/mdns-browser/pull/1296))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to b2b2c47 ([#1297](https://github.com/hrzlgnm/mdns-browser/pull/1297))

- *(deps)* Update rust crate tokio to v1.47.1 ([#1298](https://github.com/hrzlgnm/mdns-browser/pull/1298))

- *(deps)* Lock file maintenance ([#1299](https://github.com/hrzlgnm/mdns-browser/pull/1299))

- *(deps)* Update rust crate tauri-plugin-opener to v2.4.0 ([#1300](https://github.com/hrzlgnm/mdns-browser/pull/1300))

- *(deps)* Update crate-ci/typos action to v1.35.1 ([#1301](https://github.com/hrzlgnm/mdns-browser/pull/1301))

- *(deps)* Update archlinux:base-devel docker digest to 15d3106 ([#1302](https://github.com/hrzlgnm/mdns-browser/pull/1302))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to d10a4e7 ([#1303](https://github.com/hrzlgnm/mdns-browser/pull/1303))

- *(deps)* Update actions/download-artifact action to v5 ([#1304](https://github.com/hrzlgnm/mdns-browser/pull/1304))

- *(deps)* Update rust crate clap to v4.5.43 ([#1305](https://github.com/hrzlgnm/mdns-browser/pull/1305))

- *(deps)* Update crate-ci/typos action to v1.35.2 ([#1306](https://github.com/hrzlgnm/mdns-browser/pull/1306))

- *(deps)* Update crate-ci/typos action to v1.35.3 ([#1307](https://github.com/hrzlgnm/mdns-browser/pull/1307))

## [0.21.7] - 2025-07-29 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.21.6...mdns-browser-v0.21.7)

### Dependencies

- *(deps)* Update rust crate tauri-plugin-opener to v2.4.0 ([#1289](https://github.com/hrzlgnm/mdns-browser/pull/1289))

## [0.21.6] - 2025-07-29 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.21.5...mdns-browser-v0.21.6)

### Dependencies

- *(deps)* Update rust crate tokio to v1.47.0 ([#1280](https://github.com/hrzlgnm/mdns-browser/pull/1280))

- *(deps)* Update rust crate leptos to v0.8.6 ([#1281](https://github.com/hrzlgnm/mdns-browser/pull/1281))

- *(deps)* Update hugo19941994/delete-draft-releases action to v2 ([#1282](https://github.com/hrzlgnm/mdns-browser/pull/1282))

- *(deps)* Lock file maintenance ([#1283](https://github.com/hrzlgnm/mdns-browser/pull/1283))

- *(deps)* Update rust crate tauri-plugin-opener to v2.4.0 ([#1284](https://github.com/hrzlgnm/mdns-browser/pull/1284))

- *(deps)* Update archlinux:base-devel docker digest to af82cf8 ([#1285](https://github.com/hrzlgnm/mdns-browser/pull/1285))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 80b189b ([#1287](https://github.com/hrzlgnm/mdns-browser/pull/1287))

- *(deps)* Lock file maintenance ([#1288](https://github.com/hrzlgnm/mdns-browser/pull/1288))

### Maintenance

- *(ci)* Add paths-ignore filters to Android and Desktop GitHub Actions workflows ([#1279](https://github.com/hrzlgnm/mdns-browser/pull/1279))

## [0.21.5] - 2025-07-24 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.21.4...mdns-browser-v0.21.5)

### Dependencies

- *(deps)* Update anchore/sbom-action digest to 7b36ad6 ([#1272](https://github.com/hrzlgnm/mdns-browser/pull/1272))

- *(deps)* Update archlinux:base-devel docker digest to 210f84b ([#1273](https://github.com/hrzlgnm/mdns-browser/pull/1273))

- *(deps)* Update dependency tauri-cli to v2.7.1 ([#1274](https://github.com/hrzlgnm/mdns-browser/pull/1274))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 3efd7c7 ([#1275](https://github.com/hrzlgnm/mdns-browser/pull/1275))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 4664bbd ([#1276](https://github.com/hrzlgnm/mdns-browser/pull/1276))

- *(deps)* Lock file maintenance ([#1277](https://github.com/hrzlgnm/mdns-browser/pull/1277))

## [0.21.4] - 2025-07-21 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.21.3...mdns-browser-v0.21.4)

### Changed

- Fix typo in Cargo.toml by changing resolve to resolver in workspace section ([#1271](https://github.com/hrzlgnm/mdns-browser/pull/1271))

## [0.21.3] - 2025-07-21 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.21.2...mdns-browser-v0.21.3)

### Changed

- Set resolve version to 2 in Cargo.toml workspace section ([#1270](https://github.com/hrzlgnm/mdns-browser/pull/1270))

## [0.21.2] - 2025-07-21 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.21.1...mdns-browser-v0.21.2)

### Dependencies

- *(deps)* Update tauri monorepo ([#1266](https://github.com/hrzlgnm/mdns-browser/pull/1266))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to e76eee3 ([#1267](https://github.com/hrzlgnm/mdns-browser/pull/1267))

- *(deps)* Update rust crate reactive_stores to v0.2.5 ([#1268](https://github.com/hrzlgnm/mdns-browser/pull/1268))

- *(deps)* Update rust crate leptos to v0.8.5 ([#1269](https://github.com/hrzlgnm/mdns-browser/pull/1269))

## [0.21.1] - 2025-07-20 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.21.0...mdns-browser-v0.21.1)

### Dependencies

- *(deps)* Update rust crate reactive_stores to v0.2.4 ([#1265](https://github.com/hrzlgnm/mdns-browser/pull/1265))

- *(deps)* Update rust crate leptos to v0.8.4 ([#1247](https://github.com/hrzlgnm/mdns-browser/pull/1247))

## [0.21.0] - 2025-07-19 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.20.4...mdns-browser-v0.21.0)

### Added

- Add sorting by port, and IP to service browsing UI and logic ([#1264](https://github.com/hrzlgnm/mdns-browser/pull/1264))

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to ae06553 ([#1259](https://github.com/hrzlgnm/mdns-browser/pull/1259))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 7570720 ([#1260](https://github.com/hrzlgnm/mdns-browser/pull/1260))

- *(deps)* Update rust crate serde_json to v1.0.141 ([#1263](https://github.com/hrzlgnm/mdns-browser/pull/1263))

## [0.20.4] - 2025-07-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.20.3...mdns-browser-v0.20.4)

### Added

- Disable mDNS incapable interfaces on `ServiceDaemon` ([#1258](https://github.com/hrzlgnm/mdns-browser/pull/1258))

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to 10b7661 ([#1256](https://github.com/hrzlgnm/mdns-browser/pull/1256))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to bb45a80 ([#1257](https://github.com/hrzlgnm/mdns-browser/pull/1257))

## [0.20.3] - 2025-07-14 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.20.2...mdns-browser-v0.20.3)

### Fixed

- Add deduplication of sorted addresses in from_resolved_service_detailed ([#1254](https://github.com/hrzlgnm/mdns-browser/pull/1254))

## [0.20.2] - 2025-07-14 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.20.1...mdns-browser-v0.20.2)

### Added

- Use new ServiceDetailed API from mdns_sd ([#1251](https://github.com/hrzlgnm/mdns-browser/pull/1251))

- Add ScopedAddr type and update ResolvedService usage ([#1252](https://github.com/hrzlgnm/mdns-browser/pull/1252))

## [0.20.1] - 2025-07-13 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.20.0...mdns-browser-v0.20.1)

### Changed

- Add explicit conflict declarations between mdns-browser and mdns-browser-bin ([#1250](https://github.com/hrzlgnm/mdns-browser/pull/1250))

## [0.20.0] - 2025-07-13 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.19.7...mdns-browser-v0.20.0)

### Changed

- Update Renovate config to use automerge preset extends and remove explicit settings ([#1187](https://github.com/hrzlgnm/mdns-browser/pull/1187))

- Reorder extends array entries in .github/renovate.json5 configuration file ([#1189](https://github.com/hrzlgnm/mdns-browser/pull/1189))

- Remove header comment line about global drop event handling in index.js ([#1191](https://github.com/hrzlgnm/mdns-browser/pull/1191))

- Update Renovate config for presets, automerge, concurrency, and scheduling ([#1194](https://github.com/hrzlgnm/mdns-browser/pull/1194))

- Update string formatting to use Rust inline variable interpolation syntax ([#1225](https://github.com/hrzlgnm/mdns-browser/pull/1225))

- Update mdns-sd dependency to use Git repository ([#1249](https://github.com/hrzlgnm/mdns-browser/pull/1249))

### Dependencies

- *(deps)* Update rust crate clap to v4.5.40 ([#1182](https://github.com/hrzlgnm/mdns-browser/pull/1182))

- *(deps)* Update archlinux:base-devel docker digest to 5b87f50 ([#1183](https://github.com/hrzlgnm/mdns-browser/pull/1183))

- *(deps)* Update softprops/action-gh-release digest to d5382d3 ([#1184](https://github.com/hrzlgnm/mdns-browser/pull/1184))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 8410f1c ([#1185](https://github.com/hrzlgnm/mdns-browser/pull/1185))

- *(deps)* Update softprops/action-gh-release digest to 72f2c25 ([#1190](https://github.com/hrzlgnm/mdns-browser/pull/1190))

- *(deps)* Update actions/attest-sbom digest to bd218ad ([#1193](https://github.com/hrzlgnm/mdns-browser/pull/1193))

- *(deps)* Update actions/attest-build-provenance action to v2.4.0 ([#1192](https://github.com/hrzlgnm/mdns-browser/pull/1192))

- *(deps)* Update anchore/sbom-action digest to 9246b90 ([#1195](https://github.com/hrzlgnm/mdns-browser/pull/1195))

- *(deps)* Update rust crate serde_with to v3.13.0 ([#1196](https://github.com/hrzlgnm/mdns-browser/pull/1196))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to b922884 ([#1197](https://github.com/hrzlgnm/mdns-browser/pull/1197))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to aa150d5 ([#1198](https://github.com/hrzlgnm/mdns-browser/pull/1198))

- *(deps)* Update archlinux:base-devel docker digest to 3f808d4 ([#1199](https://github.com/hrzlgnm/mdns-browser/pull/1199))

- *(deps)* Update rust crate tauri-plugin-opener to v2.3.0 ([#1202](https://github.com/hrzlgnm/mdns-browser/pull/1202))

- *(deps)* Update rust crate tauri-plugin-clipboard-manager to v2.2.3 ([#1200](https://github.com/hrzlgnm/mdns-browser/pull/1200))

- *(deps)* Update rust crate tauri-plugin-log to v2.5.0 ([#1201](https://github.com/hrzlgnm/mdns-browser/pull/1201))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 3d775cc ([#1203](https://github.com/hrzlgnm/mdns-browser/pull/1203))

- *(deps)* Update rust crate tauri-plugin-updater to v2.8.0 ([#1204](https://github.com/hrzlgnm/mdns-browser/pull/1204))

- *(deps)* Update baptiste0928/cargo-install digest to e38323e ([#1205](https://github.com/hrzlgnm/mdns-browser/pull/1205))

- *(deps)* Update rust crate tauri-plugin-updater to v2.8.1 ([#1206](https://github.com/hrzlgnm/mdns-browser/pull/1206))

- *(deps)* Update rust crate mdns-sd to v0.13.10 ([#1207](https://github.com/hrzlgnm/mdns-browser/pull/1207))

- *(deps)* Update archlinux:base-devel docker digest to bb4464b ([#1209](https://github.com/hrzlgnm/mdns-browser/pull/1209))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to dd5a368 ([#1210](https://github.com/hrzlgnm/mdns-browser/pull/1210))

- *(deps)* Update rust crate tauri-plugin-log to v2.5.1 ([#1212](https://github.com/hrzlgnm/mdns-browser/pull/1212))

- *(deps)* Update rust crate tauri-plugin-opener to v2.3.1 ([#1213](https://github.com/hrzlgnm/mdns-browser/pull/1213))

- *(deps)* Lock file maintenance ([#1214](https://github.com/hrzlgnm/mdns-browser/pull/1214))

- *(deps)* Update dependency tauri-cli to v2.6.0 ([#1211](https://github.com/hrzlgnm/mdns-browser/pull/1211))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 8163ffc ([#1216](https://github.com/hrzlgnm/mdns-browser/pull/1216))

- *(deps)* Update swatinem/rust-cache digest to 98c8021 ([#1217](https://github.com/hrzlgnm/mdns-browser/pull/1217))

- *(deps)* Update rust crate tauri-plugin-clipboard-manager to v2.3.0 ([#1218](https://github.com/hrzlgnm/mdns-browser/pull/1218))

- *(deps)* Update rust crate tauri-plugin-opener to v2.4.0 ([#1220](https://github.com/hrzlgnm/mdns-browser/pull/1220))

- *(deps)* Update rust crate tauri-plugin-log to v2.6.0 ([#1219](https://github.com/hrzlgnm/mdns-browser/pull/1219))

- *(deps)* Update rust crate tauri-plugin-updater to v2.9.0 ([#1221](https://github.com/hrzlgnm/mdns-browser/pull/1221))

- *(deps)* Update tauri monorepo to v2.6.1 ([#1222](https://github.com/hrzlgnm/mdns-browser/pull/1222))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 1c62e89 ([#1223](https://github.com/hrzlgnm/mdns-browser/pull/1223))

- *(deps)* Update rust crate tauri to v2.6.2 ([#1224](https://github.com/hrzlgnm/mdns-browser/pull/1224))

- *(deps)* Update tauri-apps/tauri-action action to v0.5.21 10 ([#1226](https://github.com/hrzlgnm/mdns-browser/pull/1226))

- *(deps)* Update dependency tauri-cli to v2.6.2 ([#1227](https://github.com/hrzlgnm/mdns-browser/pull/1227))

- *(deps)* Update tauri-apps/tauri-action action to v0.5.22 ([#1229](https://github.com/hrzlgnm/mdns-browser/pull/1229))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to f3c97d4 ([#1228](https://github.com/hrzlgnm/mdns-browser/pull/1228))

- *(deps)* Update crate-ci/typos action to v1.34.0 ([#1230](https://github.com/hrzlgnm/mdns-browser/pull/1230))

- *(deps)* Update rust crate serde_with to v3.14.0 ([#1231](https://github.com/hrzlgnm/mdns-browser/pull/1231))

- *(deps)* Update archlinux:base-devel docker digest to 16c85e5 ([#1232](https://github.com/hrzlgnm/mdns-browser/pull/1232))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to d26bbe1 ([#1234](https://github.com/hrzlgnm/mdns-browser/pull/1234))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to ad47064 ([#1233](https://github.com/hrzlgnm/mdns-browser/pull/1233))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 3f1babb ([#1235](https://github.com/hrzlgnm/mdns-browser/pull/1235))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 5c8cbc3 ([#1236](https://github.com/hrzlgnm/mdns-browser/pull/1236))

- *(deps)* Update rust crate tokio to v1.46.0 ([#1237](https://github.com/hrzlgnm/mdns-browser/pull/1237))

- *(deps)* Update anchore/sbom-action digest to cee1b8e ([#1238](https://github.com/hrzlgnm/mdns-browser/pull/1238))

- *(deps)* Update dependency cargo-auditable to v0.7.0 ([#1239](https://github.com/hrzlgnm/mdns-browser/pull/1239))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to e08d9b9 ([#1240](https://github.com/hrzlgnm/mdns-browser/pull/1240))

- *(deps)* Update rust crate tokio to v1.46.1 ([#1241](https://github.com/hrzlgnm/mdns-browser/pull/1241))

- *(deps)* Update archlinux:base-devel docker digest to 7beca11 ([#1242](https://github.com/hrzlgnm/mdns-browser/pull/1242))

- *(deps)* Update rust crate mdns-sd to v0.13.11 ([#1243](https://github.com/hrzlgnm/mdns-browser/pull/1243))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 4584074 ([#1244](https://github.com/hrzlgnm/mdns-browser/pull/1244))

- *(deps)* Update rust crate clap to v4.5.41 ([#1245](https://github.com/hrzlgnm/mdns-browser/pull/1245))

- *(deps)* Update rust crate reactive_stores to v0.2.3 ([#1246](https://github.com/hrzlgnm/mdns-browser/pull/1246))

- *(deps)* Lock file maintenance ([#1248](https://github.com/hrzlgnm/mdns-browser/pull/1248))

## [0.19.7] - 2025-06-09 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.19.6...mdns-browser-v0.19.7)

### Fixed

- Refactor drag-and-drop event handling to selectively block non-editable targets ([#1181](https://github.com/hrzlgnm/mdns-browser/pull/1181))

## [0.19.6] - 2025-06-09 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.19.5...mdns-browser-v0.19.6)

### Added

- Disable drag-and-drop interactions to prevent uninended navigation ([#1180](https://github.com/hrzlgnm/mdns-browser/pull/1180))

## [0.19.5] - 2025-06-08 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.19.4...mdns-browser-v0.19.5)

### Added

- Indicate interactivity on `ThemeSwitcher` icon ([#1179](https://github.com/hrzlgnm/mdns-browser/pull/1179))

### Changed

- Use SCCACHE_PATH env var to set RUSTC_WRAPPER ([#1173](https://github.com/hrzlgnm/mdns-browser/pull/1173))

- Update workflow to exclude sccache on Windows ([#1174](https://github.com/hrzlgnm/mdns-browser/pull/1174))

- Switch thaw dependencies to Git and update checkbox disabling logic in UI ([#1175](https://github.com/hrzlgnm/mdns-browser/pull/1175))

- Update GitHub Actions workflow to restrict specific steps to Ubuntu runners ([#1176](https://github.com/hrzlgnm/mdns-browser/pull/1176))

- Optimize CI workflows and restrict tests to models package ([#1177](https://github.com/hrzlgnm/mdns-browser/pull/1177))

### Dependencies

- *(deps)* Pin mozilla-actions/sccache-action action to 7d986dd ([#1172](https://github.com/hrzlgnm/mdns-browser/pull/1172))

- *(deps)* Update rust crate icondata to 0.6 ([#1178](https://github.com/hrzlgnm/mdns-browser/pull/1178))

### Maintenance

- *(ci)* Enable sccache ([#1171](https://github.com/hrzlgnm/mdns-browser/pull/1171))

## [0.19.4] - 2025-06-05 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.19.3...mdns-browser-v0.19.4)

### Changed

- Remove redundant event structs and unify event type definitions ([#1164](https://github.com/hrzlgnm/mdns-browser/pull/1164))

- Move sections about audiable builds and attestation to readme ([#1166](https://github.com/hrzlgnm/mdns-browser/pull/1166))

- Simplify subscription in event listener functions ([#1167](https://github.com/hrzlgnm/mdns-browser/pull/1167))

- Remove unused GetUntracked import from Browse component ([#1168](https://github.com/hrzlgnm/mdns-browser/pull/1168))

- Fix typo in .coderabbit.yaml tone_instructions field ([#1169](https://github.com/hrzlgnm/mdns-browser/pull/1169))

## [0.19.3] - 2025-06-03 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.19.2...mdns-browser-v0.19.3)

### Added

- Ignore redundant updates of resolved services ([#1163](https://github.com/hrzlgnm/mdns-browser/pull/1163))

## [0.19.2] - 2025-06-03 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.19.1...mdns-browser-v0.19.2)

### Changed

- Refactor event system to use async subscriber closures ([#1157](https://github.com/hrzlgnm/mdns-browser/pull/1157))

- Only specify up to minor version in dependencies ([#1159](https://github.com/hrzlgnm/mdns-browser/pull/1159))

- Only specify up to minor version in more dependencies ([#1160](https://github.com/hrzlgnm/mdns-browser/pull/1160))

### Dependencies

- *(deps)* Lock file maintenance ([#1161](https://github.com/hrzlgnm/mdns-browser/pull/1161))

### Fixed

- Spelling of browse_types command ([#1162](https://github.com/hrzlgnm/mdns-browser/pull/1162))

## [0.19.1] - 2025-06-02 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.19.0...mdns-browser-v0.19.1)

### Changed

- Document `--enable-devtools` cli option ([#1141](https://github.com/hrzlgnm/mdns-browser/pull/1141))

- Event listening system and helpers ([#1149](https://github.com/hrzlgnm/mdns-browser/pull/1149))

- Change glob import to specific component import ([#1152](https://github.com/hrzlgnm/mdns-browser/pull/1152))

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to cc583ad ([#1142](https://github.com/hrzlgnm/mdns-browser/pull/1142))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 5a9a49a ([#1143](https://github.com/hrzlgnm/mdns-browser/pull/1143))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to f5bda9f ([#1144](https://github.com/hrzlgnm/mdns-browser/pull/1144))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to ebdf265 ([#1145](https://github.com/hrzlgnm/mdns-browser/pull/1145))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 2a4a2c1 ([#1146](https://github.com/hrzlgnm/mdns-browser/pull/1146))

- *(deps)* Update crate-ci/typos action to v1.33.1 ([#1147](https://github.com/hrzlgnm/mdns-browser/pull/1147))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to c6e7319 ([#1148](https://github.com/hrzlgnm/mdns-browser/pull/1148))

- *(deps)* Update archlinux:base-devel docker digest to 3f7f6e4 ([#1151](https://github.com/hrzlgnm/mdns-browser/pull/1151))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 4b0ca29 ([#1154](https://github.com/hrzlgnm/mdns-browser/pull/1154))

### Fixed

- Report an Issue to preload the correct issue template ([#1153](https://github.com/hrzlgnm/mdns-browser/pull/1153))

## [0.19.0] - 2025-05-27 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.18.5...mdns-browser-v0.19.0)

### Added

- Add enable_devtools CLI argument to enable devtools at startup ([#1136](https://github.com/hrzlgnm/mdns-browser/pull/1136))

- Disable Verify button of resolved services when not browsing anymore ([#1138](https://github.com/hrzlgnm/mdns-browser/pull/1138))

### Changed

- Centralize protocol flag management in a ProtocolFlags component ([#1135](https://github.com/hrzlgnm/mdns-browser/pull/1135))

- Refactor protocol flags handling to set entire object and optimize updates ([#1139](https://github.com/hrzlgnm/mdns-browser/pull/1139))

- Don't update a dead service if removed again ([#1140](https://github.com/hrzlgnm/mdns-browser/pull/1140))

### Dependencies

- *(deps)* Update rust crate tokio to v1.45.1 ([#1131](https://github.com/hrzlgnm/mdns-browser/pull/1131))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 6ddd6c7 ([#1132](https://github.com/hrzlgnm/mdns-browser/pull/1132))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 8897189 ([#1134](https://github.com/hrzlgnm/mdns-browser/pull/1134))

- *(deps)* Update rust crate clap to v4.5.39 ([#1137](https://github.com/hrzlgnm/mdns-browser/pull/1137))

## [0.18.5] - 2025-05-24 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.18.4...mdns-browser-v0.18.5)

### Added

- Enhance filtering services by their `dead` or `alive` status. ([#1130](https://github.com/hrzlgnm/mdns-browser/pull/1130))

## [0.18.4] - 2025-05-24 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.18.3...mdns-browser-v0.18.4)

### Added

- Integrate icon rendering into CopyToClipBoardButton ([#1129](https://github.com/hrzlgnm/mdns-browser/pull/1129))

## [0.18.3] - 2025-05-24 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.18.2...mdns-browser-v0.18.3)

### Changed

- Simplify layout in ResolvedServiceItem components ([#1127](https://github.com/hrzlgnm/mdns-browser/pull/1127))

## [0.18.2] - 2025-05-24 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.18.1...mdns-browser-v0.18.2)

### Fixed

- Refine UI layout for service status ([#1126](https://github.com/hrzlgnm/mdns-browser/pull/1126))

## [0.18.1] - 2025-05-24 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.18.0...mdns-browser-v0.18.1)

### Changed

- Consolidate shared crates to workspace dependencies ([#1123](https://github.com/hrzlgnm/mdns-browser/pull/1123))

- Remove uuid crate dependency workaround ([#1124](https://github.com/hrzlgnm/mdns-browser/pull/1124))

### Fixed

- Make display of table row button texts reactive ([#1125](https://github.com/hrzlgnm/mdns-browser/pull/1125))

## [0.18.0] - 2025-05-23 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.17.1...mdns-browser-v0.18.0)

### Added

- Replace  `disabled` style by  colored status circle icon for removed services ([#1121](https://github.com/hrzlgnm/mdns-browser/pull/1121))

### Changed

- Disable lock file maintenance in renovate config

- Add coderabbit configuration file

- Ensure we are not browsing after a frontend reload ([#1112](https://github.com/hrzlgnm/mdns-browser/pull/1112))

- Migrate to thaw 0.5.0-beta ([#1074](https://github.com/hrzlgnm/mdns-browser/pull/1074))

- Tweak coderabbit to talk like jblow ([#1115](https://github.com/hrzlgnm/mdns-browser/pull/1115))

- Use a reactive stores to track resolved service updates ([#1105](https://github.com/hrzlgnm/mdns-browser/pull/1105))

- Reduce timestamp precision to microseconds ([#1120](https://github.com/hrzlgnm/mdns-browser/pull/1120))

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to f44a86a ([#1107](https://github.com/hrzlgnm/mdns-browser/pull/1107))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 22df7d1 ([#1108](https://github.com/hrzlgnm/mdns-browser/pull/1108))

- *(deps)* Lock file maintenance ([#1109](https://github.com/hrzlgnm/mdns-browser/pull/1109))

- *(deps)* Update rust crate leptos to v0.8.2 ([#1113](https://github.com/hrzlgnm/mdns-browser/pull/1113))

- *(deps)* Update rust crate uuid to v1.17.0 ([#1118](https://github.com/hrzlgnm/mdns-browser/pull/1118))

## [0.17.1] - 2025-05-19 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.17.0...mdns-browser-v0.17.1)

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to 08b8824 ([#1099](https://github.com/hrzlgnm/mdns-browser/pull/1099))

- *(deps)* Update rust crate clap to v4.5.38 ([#1100](https://github.com/hrzlgnm/mdns-browser/pull/1100))

- *(deps)* Update archlinux:base-devel docker digest to 880766d ([#1101](https://github.com/hrzlgnm/mdns-browser/pull/1101))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 1f275a2 ([#1102](https://github.com/hrzlgnm/mdns-browser/pull/1102))

- *(deps)* Update anchore/sbom-action digest to e11c554 ([#1104](https://github.com/hrzlgnm/mdns-browser/pull/1104))

### Fixed

- Ensure resolved records are updated ([#1106](https://github.com/hrzlgnm/mdns-browser/pull/1106))

## [0.17.0] - 2025-05-08 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.16.1...mdns-browser-v0.17.0)

### Added

- Allow for switching off usage of IPv4 or IPv6 for browsing ([#1098](https://github.com/hrzlgnm/mdns-browser/pull/1098))

### Changed

- *(config)* Migrate renovate config ([#1096](https://github.com/hrzlgnm/mdns-browser/pull/1096))

### Dependencies

- *(deps)* Update dependency trunk to v0.21.14 ([#1097](https://github.com/hrzlgnm/mdns-browser/pull/1097))

## [0.16.1] - 2025-05-06 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.16.0...mdns-browser-v0.16.1)

### Added

- Use dark theme on mobile platform by default ([#1095](https://github.com/hrzlgnm/mdns-browser/pull/1095))

### Changed

- Reorganize commands more ([#1089](https://github.com/hrzlgnm/mdns-browser/pull/1089))

- Reduce indentation levels in metrics update task ([#1088](https://github.com/hrzlgnm/mdns-browser/pull/1088))

- Cleanup naming ([#1087](https://github.com/hrzlgnm/mdns-browser/pull/1087))

- Use custom format for log messages ([#1093](https://github.com/hrzlgnm/mdns-browser/pull/1093))

- Remove unused events from backend ([#1094](https://github.com/hrzlgnm/mdns-browser/pull/1094))

### Dependencies

- *(deps)* Update rust crate tokio to v1.45.0 ([#1091](https://github.com/hrzlgnm/mdns-browser/pull/1091))

- *(deps)* Update sonarsource/sonarqube-scan-action digest to 2500896 ([#1092](https://github.com/hrzlgnm/mdns-browser/pull/1092))

## [0.16.0] - 2025-05-05 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.15.3...mdns-browser-v0.16.0)

### Added

- Start with system theme ([#1085](https://github.com/hrzlgnm/mdns-browser/pull/1085))

### Changed

- Pass value as RwSignal to AutoComplete ([#1077](https://github.com/hrzlgnm/mdns-browser/pull/1077))

- Factor out a ThemeSwitcher component ([#1078](https://github.com/hrzlgnm/mdns-browser/pull/1078))

- Move imports and remove redundant cloning ([#1081](https://github.com/hrzlgnm/mdns-browser/pull/1081))

- Use single source of truth for version ([#1082](https://github.com/hrzlgnm/mdns-browser/pull/1082))

- Reorganize tauri commands ([#1083](https://github.com/hrzlgnm/mdns-browser/pull/1083))

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to 39c081e ([#1084](https://github.com/hrzlgnm/mdns-browser/pull/1084))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 8924114 ([#1086](https://github.com/hrzlgnm/mdns-browser/pull/1086))

## [0.15.3] - 2025-05-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.15.2...mdns-browser-v0.15.3)

### Changed

- Disable trunk version check ([#1059](https://github.com/hrzlgnm/mdns-browser/pull/1059))

- Add bug report issue template ([#1060](https://github.com/hrzlgnm/mdns-browser/pull/1060))

- Fix bug report template

- Add screenshot sectio to bug report issue template

- Exclude sonar coverage

- Fix typo in comment

- Remove unused dependency leptos_meta ([#1070](https://github.com/hrzlgnm/mdns-browser/pull/1070))

### Dependencies

- *(deps)* Update actions/attest-build-provenance action to v2.3.0 ([#1054](https://github.com/hrzlgnm/mdns-browser/pull/1054))

- *(deps)* Update crate-ci/typos action to v1.31.2 ([#1053](https://github.com/hrzlgnm/mdns-browser/pull/1053))

- *(deps)* Update archlinux:base-devel docker digest to d53a6f8 ([#1055](https://github.com/hrzlgnm/mdns-browser/pull/1055))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 21d02a6 ([#1056](https://github.com/hrzlgnm/mdns-browser/pull/1056))

- *(deps)* Update rust crate chrono to v0.4.41 ([#1057](https://github.com/hrzlgnm/mdns-browser/pull/1057))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to e8290ad ([#1063](https://github.com/hrzlgnm/mdns-browser/pull/1063))

- *(deps)* Lock file maintenance ([#1065](https://github.com/hrzlgnm/mdns-browser/pull/1065))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 7816cc9 ([#1064](https://github.com/hrzlgnm/mdns-browser/pull/1064))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to a673de5 ([#1062](https://github.com/hrzlgnm/mdns-browser/pull/1062))

- *(deps)* Update rust crate leptos_meta to 0.8 ([#1067](https://github.com/hrzlgnm/mdns-browser/pull/1067))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to df0b9dc ([#1068](https://github.com/hrzlgnm/mdns-browser/pull/1068))

- *(deps)* Update crate-ci/typos action to v1.32.0 ([#1069](https://github.com/hrzlgnm/mdns-browser/pull/1069))

- *(deps)* Update rust crate thaw_utils to v0.1.2 ([#1072](https://github.com/hrzlgnm/mdns-browser/pull/1072))

- *(deps)* Update rust crate thaw to v0.4.7 ([#1071](https://github.com/hrzlgnm/mdns-browser/pull/1071))

- *(deps)* Update dependency cargo-auditable to v0.6.7 ([#1073](https://github.com/hrzlgnm/mdns-browser/pull/1073))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to b35edf6 ([#1075](https://github.com/hrzlgnm/mdns-browser/pull/1075))

- *(deps)* Update rust crate mdns-sd to v0.13.9 ([#1076](https://github.com/hrzlgnm/mdns-browser/pull/1076))

## [0.15.2] - 2025-04-27 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.15.1...mdns-browser-v0.15.2)

### Changed

- Format css and js code using prettier with tab width of 4 ([#1052](https://github.com/hrzlgnm/mdns-browser/pull/1052))

## [0.15.1] - 2025-04-27 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.15.0...mdns-browser-v0.15.1)

### Changed

- Deduplicate listening, browsing and table row rendering ([#1044](https://github.com/hrzlgnm/mdns-browser/pull/1044))

- Fix usage of !important in css ([#1046](https://github.com/hrzlgnm/mdns-browser/pull/1046))

- Add doc strings to app/listen.rs module ([#1047](https://github.com/hrzlgnm/mdns-browser/pull/1047))

- State tracking and improve command error handling ([#1049](https://github.com/hrzlgnm/mdns-browser/pull/1049))

### Dependencies

- *(deps)* Update rust crate tauri-plugin-updater to v2.7.1 ([#1033](https://github.com/hrzlgnm/mdns-browser/pull/1033))

- *(deps)* Update rust crate tauri-plugin-log to v2.4.0 ([#1034](https://github.com/hrzlgnm/mdns-browser/pull/1034))

- *(deps)* Update rust crate tauri to v2.5.1 ([#1035](https://github.com/hrzlgnm/mdns-browser/pull/1035))

- *(deps)* Update actions/download-artifact digest to d3f86a1 ([#1036](https://github.com/hrzlgnm/mdns-browser/pull/1036))

- *(deps)* Update anchore/sbom-action digest to 9f73021 ([#1037](https://github.com/hrzlgnm/mdns-browser/pull/1037))

## [0.15.0] - 2025-04-23 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.14.5...mdns-browser-v0.15.0)

### Dependencies

- *(deps)* Update archlinux:base-devel docker digest to ef9c9e8 ([#1030](https://github.com/hrzlgnm/mdns-browser/pull/1030))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to f19d580 ([#1031](https://github.com/hrzlgnm/mdns-browser/pull/1031))

- *(deps)* Update rust crate mdns-sd to v0.13.8 ([#1032](https://github.com/hrzlgnm/mdns-browser/pull/1032))

## [0.14.5] - 2025-04-21 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.14.4...mdns-browser-v0.14.5)

### Changed

- Cleanup workflows ([#1025](https://github.com/hrzlgnm/mdns-browser/pull/1025))

- Show metrics as grid instead of table ([#1029](https://github.com/hrzlgnm/mdns-browser/pull/1029))

### Dependencies

- *(deps)* Update softprops/action-gh-release digest to da05d55 ([#1026](https://github.com/hrzlgnm/mdns-browser/pull/1026))

- *(deps)* Update rust crate clap to v4.5.37 ([#1027](https://github.com/hrzlgnm/mdns-browser/pull/1027))

- *(deps)* Update rust crate thaw to v0.4.6 ([#1028](https://github.com/hrzlgnm/mdns-browser/pull/1028))

## [0.14.4] - 2025-04-18 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.14.3...mdns-browser-v0.14.4)

### Changed

- Subscribe void linux publish workflows to published event

## [0.14.3] - 2025-04-18 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.14.2...mdns-browser-v0.14.3)

### Changed

- Refactor publish workflows to start on prereleased releases

- Subscribe publish workflows to published event

## [0.14.2] - 2025-04-18 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.14.0...mdns-browser-v0.14.2)

### Changed

- Also create a tag when bumping the version

- Fix tagging

- Bump version

### Fixed

- Move counter badge next to stop button ([#1024](https://github.com/hrzlgnm/mdns-browser/pull/1024))

## [0.14.0] - 2025-04-18 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.13.2...mdns-browser-v0.14.0)

### Added

- Add number of displayed services badge ([#1023](https://github.com/hrzlgnm/mdns-browser/pull/1023))

### Changed

- Install komac in winget publish release action ([#1018](https://github.com/hrzlgnm/mdns-browser/pull/1018))

- Add sonarqube scanning ([#1020](https://github.com/hrzlgnm/mdns-browser/pull/1020))

### Dependencies

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-void-package-builder:v1 docker digest to fbea29a ([#1019](https://github.com/hrzlgnm/mdns-browser/pull/1019))

- *(deps)* Pin dependencies ([#1021](https://github.com/hrzlgnm/mdns-browser/pull/1021))

## [0.13.2] - 2025-04-16 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.13.1...mdns-browser-v0.13.2)

### Changed

- Bump version workflow creates a signed commit ([#1008](https://github.com/hrzlgnm/mdns-browser/pull/1008))

- *(config)* Migrate renovate config ([#1014](https://github.com/hrzlgnm/mdns-browser/pull/1014))

### Dependencies

- *(deps)* Update tauri monorepo ([#1010](https://github.com/hrzlgnm/mdns-browser/pull/1010))

- *(deps)* Update rust crate mdns-sd to v0.13.7 ([#1015](https://github.com/hrzlgnm/mdns-browser/pull/1015))

### Fixed

- Downgrade crate mdns-sd to v0.13.2 to resolve an issue ([#1016](https://github.com/hrzlgnm/mdns-browser/pull/1016))

## [0.13.1] - 2025-04-14 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.13.0...mdns-browser-v0.13.1)

### Changed

- Document new command line options ([#999](https://github.com/hrzlgnm/mdns-browser/pull/999))

### Dependencies

- *(deps)* Lock file maintenance ([#994](https://github.com/hrzlgnm/mdns-browser/pull/994))

- *(deps)* Lock file maintenance ([#996](https://github.com/hrzlgnm/mdns-browser/pull/996))

- *(deps)* Update archlinux:base-devel docker digest to 6c2b425 ([#1000](https://github.com/hrzlgnm/mdns-browser/pull/1000))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to fcd57e0 ([#1004](https://github.com/hrzlgnm/mdns-browser/pull/1004))

### Maintenance

- *(ci)* Don't ask for confirmation in CI ([#991](https://github.com/hrzlgnm/mdns-browser/pull/991))

- *(ci)* Use correct tag_name property from the release event ([#992](https://github.com/hrzlgnm/mdns-browser/pull/992))

- *(ci)* Rename sbom artifacts and use platform names ([#1001](https://github.com/hrzlgnm/mdns-browser/pull/1001))

- *(ci)* Only checksum binaries and source tar balls ([#1003](https://github.com/hrzlgnm/mdns-browser/pull/1003))

## [0.13.0] - 2025-04-13 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.12.0...mdns-browser-v0.13.0)

### Added

- Block browsing if no network interface is up ([#986](https://github.com/hrzlgnm/mdns-browser/pull/986))

### Changed

- *(attestation)* Use correct path in SBOM attestation ([#965](https://github.com/hrzlgnm/mdns-browser/pull/965))

- Add checksums for tarball from tag archive ([#979](https://github.com/hrzlgnm/mdns-browser/pull/979))

- Add docker image for testing and publishing to AUR ([#981](https://github.com/hrzlgnm/mdns-browser/pull/981))

- Fix publishing new versions to AUR ([#980](https://github.com/hrzlgnm/mdns-browser/pull/980))

- *(actions)* Use specific version of michidk/run-komac ([#983](https://github.com/hrzlgnm/mdns-browser/pull/983))

### Dependencies

- *(deps)* Update rust crate clap to v4.5.36 ([#964](https://github.com/hrzlgnm/mdns-browser/pull/964))

- *(deps)* Pin dependencies ([#984](https://github.com/hrzlgnm/mdns-browser/pull/984))

- *(deps)* Update ghcr.io/hrzlgnm/mdns-browser-arch-aur-builder:v1 docker digest to 91bbc1e ([#985](https://github.com/hrzlgnm/mdns-browser/pull/985))

### Maintenance

- *(ci)* Publish release assets checksums ([#967](https://github.com/hrzlgnm/mdns-browser/pull/967))

- *(ci)* Fix publishing release asset checksums ([#969](https://github.com/hrzlgnm/mdns-browser/pull/969))

- *(ci)* Fix publish release assets download repository name ([#970](https://github.com/hrzlgnm/mdns-browser/pull/970))

- *(ci)* Fix publish release assets permissions ([#971](https://github.com/hrzlgnm/mdns-browser/pull/971))

- *(ci)* Fix publish release assets action versions ([#972](https://github.com/hrzlgnm/mdns-browser/pull/972))

- *(ci)* Fix publish release checksums ([#973](https://github.com/hrzlgnm/mdns-browser/pull/973))

- *(ci)* Publish release checksums for each file separately ([#975](https://github.com/hrzlgnm/mdns-browser/pull/975))

- *(ci)* Publish checksums on released event ([#976](https://github.com/hrzlgnm/mdns-browser/pull/976))

- *(ci)* Add workflow for publishing to AUR ([#977](https://github.com/hrzlgnm/mdns-browser/pull/977))

## [0.12.0] - 2025-04-11 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.34...mdns-browser-v0.12.0)

### Added

- Add `-V, --version` option ([#963](https://github.com/hrzlgnm/mdns-browser/pull/963))

### Changed

- Add manually triggered bump version workflow ([#958](https://github.com/hrzlgnm/mdns-browser/pull/958))

- Fix Cargo.toml path ([#961](https://github.com/hrzlgnm/mdns-browser/pull/961))

- Fix setting up git config

### Dependencies

- *(deps)* Update actions/checkout action to v4 ([#959](https://github.com/hrzlgnm/mdns-browser/pull/959))

### Fixed

- Improve nvidia detection ([#956](https://github.com/hrzlgnm/mdns-browser/pull/956))

### Maintenance

- *(ci)* Set dry-run to true and create-release to false

- *(ci)* Migrate to manually triggered bumping workflow

- *(ci)* Version bump workflow: allow creating pull requests

- *(ci)* Fix updating shared constants in Cargo.lock

## [0.11.34] - 2025-04-10 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.33...mdns-browser-v0.11.34)

### Changed

- Fix macOS SBOM attestation ([#953](https://github.com/hrzlgnm/mdns-browser/pull/953))

- Subscribe `metrics` once, stop `type` browsing on reload ([#954](https://github.com/hrzlgnm/mdns-browser/pull/954))

## [0.11.33] - 2025-04-10 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.32...mdns-browser-v0.11.33)

### Dependencies

- *(deps)* Bump crossbeam-channel from 0.5.14 to 0.5.15 ([#948](https://github.com/hrzlgnm/mdns-browser/pull/948))

## [0.11.32] - 2025-04-10 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.31...mdns-browser-v0.11.32)

### Dependencies

- *(deps)* Update dependency trunk to v0.21.13 ([#941](https://github.com/hrzlgnm/mdns-browser/pull/941))

- *(deps)* Lock file maintenance ([#939](https://github.com/hrzlgnm/mdns-browser/pull/939))

- *(deps)* Update rust crate mdns-sd to v0.13.6 ([#942](https://github.com/hrzlgnm/mdns-browser/pull/942))

- *(deps)* Update actions/setup-java digest to c5195ef ([#943](https://github.com/hrzlgnm/mdns-browser/pull/943))

### Fixed

- Only disable webkit dmabuf rendering if nvidia driver is detected ([#949](https://github.com/hrzlgnm/mdns-browser/pull/949))

## [0.11.31] - 2025-04-06 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.30...mdns-browser-v0.11.31)

### Added

- Build macos bundle using universal-apple-darwin target ([#938](https://github.com/hrzlgnm/mdns-browser/pull/938))

### Changed

- Set auto bump label to ignore ([#934](https://github.com/hrzlgnm/mdns-browser/pull/934))

### Dependencies

- *(deps)* Update rust crate tokio to v1.44.2 ([#936](https://github.com/hrzlgnm/mdns-browser/pull/936))

## [0.11.30] - 2025-04-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.29...mdns-browser-v0.11.30)

### Added

- Use async runtime instead of threads ([#932](https://github.com/hrzlgnm/mdns-browser/pull/932))

### Changed

- Ignore version bump in release drafter ([#927](https://github.com/hrzlgnm/mdns-browser/pull/927))

- Use Swatinem/rust-cache for caching ([#928](https://github.com/hrzlgnm/mdns-browser/pull/928))

### Fixed

- Filter out ipv6 link local addresses for opening `_http._tcp` like services ([#930](https://github.com/hrzlgnm/mdns-browser/pull/930))

### Maintenance

- *(ci)* Use correct git ref for save-if condition when caching

## [0.11.29] - 2025-04-02 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.28...mdns-browser-v0.11.29)

### Added

- Start browsing after selecting a service type and pressing enter ([#923](https://github.com/hrzlgnm/mdns-browser/pull/923))

### Changed

- Add section about installing on void linux ([#913](https://github.com/hrzlgnm/mdns-browser/pull/913))

- Add command line options documentation ([#918](https://github.com/hrzlgnm/mdns-browser/pull/918))

- Update screenshots ([#920](https://github.com/hrzlgnm/mdns-browser/pull/920))

### Dependencies

- *(deps)* Update crate-ci/typos action to v1.31.1 ([#908](https://github.com/hrzlgnm/mdns-browser/pull/908))

- *(deps)* Lock file maintenance ([#907](https://github.com/hrzlgnm/mdns-browser/pull/907))

- *(deps)* Update ghcr.io/void-linux/void-glibc docker digest to 32363ee ([#909](https://github.com/hrzlgnm/mdns-browser/pull/909))

- *(deps)* Update rust crate clap to v4.5.35 ([#910](https://github.com/hrzlgnm/mdns-browser/pull/910))

- *(deps)* Update tauri monorepo ([#911](https://github.com/hrzlgnm/mdns-browser/pull/911))

- *(deps)* Update rust crate tauri-plugin-updater to v2.7.0 ([#912](https://github.com/hrzlgnm/mdns-browser/pull/912))

### Fixed

- *(ux)* Make filtering service types more intuitive ([#921](https://github.com/hrzlgnm/mdns-browser/pull/921))

## [0.11.28] - 2025-03-30 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.27...mdns-browser-v0.11.28)

### Dependencies

- *(deps)* Update rust crate thaw to v0.4.5 ([#904](https://github.com/hrzlgnm/mdns-browser/pull/904))

## [0.11.15] - 2025-03-28 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.14...mdns-browser-v0.11.15)

### Changed

- Fix input check in desktop-tauri workflow

- Check tag after checking out

## [0.11.14] - 2025-03-28 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.13...mdns-browser-v0.11.14)

### Changed

- *(config)* Migrate renovate config ([#879](https://github.com/hrzlgnm/mdns-browser/pull/879))

- Verify tag matches version in tauri conf on publish ([#335](https://github.com/hrzlgnm/mdns-browser/pull/335))

### Dependencies

- *(deps)* Update crate-ci/typos action to v1.31.0 ([#878](https://github.com/hrzlgnm/mdns-browser/pull/878))

- *(deps)* Update dependency trunk to v0.21.12 ([#880](https://github.com/hrzlgnm/mdns-browser/pull/880))

### Maintenance

- *(ci)* Enable sscache ([#881](https://github.com/hrzlgnm/mdns-browser/pull/881))

## [0.11.10] - 2025-03-28 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.9...mdns-browser-v0.11.10)

### Changed

- Make debug logging a noop in log_fn macro in release builds ([#871](https://github.com/hrzlgnm/mdns-browser/pull/871))

- Move inline style to CSS ([#872](https://github.com/hrzlgnm/mdns-browser/pull/872))

- Build void-linux xbps-package ([#873](https://github.com/hrzlgnm/mdns-browser/pull/873))

- Correct docker image for void linux

- Correct install dependencies

- Use bash for cloning void packages

- Add more dependencies to install

### Dependencies

- *(deps)* Update rust crate clap to v4.5.34 ([#868](https://github.com/hrzlgnm/mdns-browser/pull/868))

- *(deps)* Update dependency trunk to v0.21.11 ([#869](https://github.com/hrzlgnm/mdns-browser/pull/869))

- *(deps)* Update dependency trunk to v0.21.12 ([#870](https://github.com/hrzlgnm/mdns-browser/pull/870))

## [0.11.9] - 2025-03-26 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.8...mdns-browser-v0.11.9)

### Added

- Pressing enter in quick filter starts browsing ([#866](https://github.com/hrzlgnm/mdns-browser/pull/866))

## [0.11.8] - 2025-03-26 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.7...mdns-browser-v0.11.8)

### Added

- Clear resolved services when starting browsing instead of stopping ([#858](https://github.com/hrzlgnm/mdns-browser/pull/858))

- Add support for opening resolved services ([#864](https://github.com/hrzlgnm/mdns-browser/pull/864))

### Dependencies

- *(deps)* Update rust crate mdns-sd to v0.13.5 ([#853](https://github.com/hrzlgnm/mdns-browser/pull/853))

- *(deps)* Update rust crate clap to v4.5.33 ([#863](https://github.com/hrzlgnm/mdns-browser/pull/863))

### Fixed

- Make details view scrollable ([#861](https://github.com/hrzlgnm/mdns-browser/pull/861))

## [0.11.6] - 2025-03-25 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.5...mdns-browser-v0.11.6)

### Dependencies

- *(deps)* Update crate-ci/typos action to v1.30.3 ([#844](https://github.com/hrzlgnm/mdns-browser/pull/844))

- *(deps)* Lock file maintenance ([#838](https://github.com/hrzlgnm/mdns-browser/pull/838))

- *(deps)* Update rust crate mdns-sd to v0.13.4 ([#845](https://github.com/hrzlgnm/mdns-browser/pull/845))

### Fixed

- Ignore invalid service types when browsing service types ([#846](https://github.com/hrzlgnm/mdns-browser/pull/846))

- Make metrics visible again by using log_fn! macro ([#848](https://github.com/hrzlgnm/mdns-browser/pull/848))

## [0.11.5] - 2025-03-24 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.4...mdns-browser-v0.11.5)

### Dependencies

- *(deps)* Update actions/upload-artifact action to v4.6.2 ([#832](https://github.com/hrzlgnm/mdns-browser/pull/832))

- *(deps)* Update rust crate leptos to v0.7.8 ([#834](https://github.com/hrzlgnm/mdns-browser/pull/834))

- *(deps)* Update rust crate leptos_meta to v0.7.8 ([#835](https://github.com/hrzlgnm/mdns-browser/pull/835))

- *(deps)* Lock file maintenance ([#837](https://github.com/hrzlgnm/mdns-browser/pull/837))

- *(deps)* Update dependency tauri-cli to v2.4.0 ([#836](https://github.com/hrzlgnm/mdns-browser/pull/836))

- *(deps)* Update rust crate log to v0.4.27 ([#839](https://github.com/hrzlgnm/mdns-browser/pull/839))

### Fixed

- Improve error handling to avoid crashing due to panics ([#840](https://github.com/hrzlgnm/mdns-browser/pull/840))

## [0.11.4] - 2025-03-19 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.3...mdns-browser-v0.11.4)

### Added

- Enabled building debug symbols ([#831](https://github.com/hrzlgnm/mdns-browser/pull/831))

### Dependencies

- *(deps)* Update actions/upload-artifact action to v4.6.2 ([#830](https://github.com/hrzlgnm/mdns-browser/pull/830))

## [0.11.3] - 2025-03-18 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.2...mdns-browser-v0.11.3)

### Added

- Add command line option to enable logging to file ([#827](https://github.com/hrzlgnm/mdns-browser/pull/827))

### Changed

- Deduplicate getting class for desktop/mobile ([#823](https://github.com/hrzlgnm/mdns-browser/pull/823))

- Split components into modules ([#824](https://github.com/hrzlgnm/mdns-browser/pull/824))

- More modules ([#825](https://github.com/hrzlgnm/mdns-browser/pull/825))

### Dependencies

- *(deps)* Update rust crate uuid to v1.16.0 ([#819](https://github.com/hrzlgnm/mdns-browser/pull/819))

- *(deps)* Update dependency trunk to v0.21.9 ([#820](https://github.com/hrzlgnm/mdns-browser/pull/820))

- *(deps)* Update rust crate tauri-plugin-updater to v2.6.1 ([#821](https://github.com/hrzlgnm/mdns-browser/pull/821))

- *(deps)* Lock file maintenance ([#822](https://github.com/hrzlgnm/mdns-browser/pull/822))

## [0.11.2] - 2025-03-13 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.1...mdns-browser-v0.11.2)

### Added

- Update style of splashscreen to match the theme from thaw ([#815](https://github.com/hrzlgnm/mdns-browser/pull/815))

- Update icon colors to match the theme of thaw ([#816](https://github.com/hrzlgnm/mdns-browser/pull/816))

### Changed

- Deduplicate size of CopyToClipboardButton with a default ([#817](https://github.com/hrzlgnm/mdns-browser/pull/817))

### Dependencies

- *(deps)* Update rust crate tauri-plugin-log to v2.3.1 ([#813](https://github.com/hrzlgnm/mdns-browser/pull/813))

- *(deps)* Update rust crate tokio to v1.44.1 ([#814](https://github.com/hrzlgnm/mdns-browser/pull/814))

## [0.11.1] - 2025-03-12 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.11.0...mdns-browser-v0.11.1)

### Added

- Disable any autocorrection attribute along with autocapitalization ([#808](https://github.com/hrzlgnm/mdns-browser/pull/808))

- Use a table to visualize the resolved service card ([#809](https://github.com/hrzlgnm/mdns-browser/pull/809))

## [0.11.0] - 2025-03-11 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.10.12...mdns-browser-v0.11.0)

### Added

- Milestone 0.11 kickoff ([#781](https://github.com/hrzlgnm/mdns-browser/pull/781))

### Changed

- Migrate to leptos 0.7 and thaw 0.4 ([#775](https://github.com/hrzlgnm/mdns-browser/pull/775))

### Dependencies

- *(deps)* Update rust crate serde to v1.0.218 ([#747](https://github.com/hrzlgnm/mdns-browser/pull/747))

- *(deps)* Update rust crate serde_json to v1.0.139 ([#746](https://github.com/hrzlgnm/mdns-browser/pull/746))

- *(deps)* Update crate-ci/typos action to v1.29.9 ([#748](https://github.com/hrzlgnm/mdns-browser/pull/748))

- *(deps)* Update rust crate uuid to v1.14.0 ([#749](https://github.com/hrzlgnm/mdns-browser/pull/749))

- *(deps)* Update rust crate log to v0.4.26 ([#750](https://github.com/hrzlgnm/mdns-browser/pull/750))

- *(deps)* Update actions/upload-artifact action to v4.6.1 ([#751](https://github.com/hrzlgnm/mdns-browser/pull/751))

- *(deps)* Update peter-evans/create-pull-request digest to dd2324f ([#753](https://github.com/hrzlgnm/mdns-browser/pull/753))

- *(deps)* Update rust crate tauri-plugin-log to v2.2.2 ([#754](https://github.com/hrzlgnm/mdns-browser/pull/754))

- *(deps)* Update rust crate tauri-plugin-updater to v2.5.1 ([#755](https://github.com/hrzlgnm/mdns-browser/pull/755))

- *(deps)* Update rust crate clap to v4.5.31 ([#738](https://github.com/hrzlgnm/mdns-browser/pull/738))

- *(deps)* Lock file maintenance ([#752](https://github.com/hrzlgnm/mdns-browser/pull/752))

- *(deps)* Update crate-ci/typos action to v1.29.10 ([#756](https://github.com/hrzlgnm/mdns-browser/pull/756))

- *(deps)* Update rust crate uuid to v1.15.0 ([#757](https://github.com/hrzlgnm/mdns-browser/pull/757))

- *(deps)* Update rust crate chrono to v0.4.40 ([#758](https://github.com/hrzlgnm/mdns-browser/pull/758))

- *(deps)* Update tauri monorepo ([#759](https://github.com/hrzlgnm/mdns-browser/pull/759))

- *(deps)* Update actions/attest-build-provenance action to v2.2.1 ([#760](https://github.com/hrzlgnm/mdns-browser/pull/760))

- *(deps)* Update rust crate uuid to v1.15.1 ([#761](https://github.com/hrzlgnm/mdns-browser/pull/761))

- *(deps)* Update actions/attest-build-provenance action to v2.2.2 ([#762](https://github.com/hrzlgnm/mdns-browser/pull/762))

- *(deps)* Update rust crate tauri-plugin-log to v2.2.3 ([#763](https://github.com/hrzlgnm/mdns-browser/pull/763))

- *(deps)* Update rust crate tauri-plugin-opener to v2.2.6 ([#764](https://github.com/hrzlgnm/mdns-browser/pull/764))

- *(deps)* Update tauri monorepo to v2.3.1 ([#765](https://github.com/hrzlgnm/mdns-browser/pull/765))

- *(deps)* Update crate-ci/typos action to v1.30.0 ([#766](https://github.com/hrzlgnm/mdns-browser/pull/766))

- *(deps)* Update tauri-apps/tauri-action action to v0.5.20 ([#767](https://github.com/hrzlgnm/mdns-browser/pull/767))

- *(deps)* Update rust crate mdns-sd to v0.13.3 ([#768](https://github.com/hrzlgnm/mdns-browser/pull/768))

- *(deps)* Update rust crate thiserror to v2.0.12 ([#770](https://github.com/hrzlgnm/mdns-browser/pull/770))

- *(deps)* Update rust crate serde_json to v1.0.140 ([#771](https://github.com/hrzlgnm/mdns-browser/pull/771))

- *(deps)* Lock file maintenance ([#769](https://github.com/hrzlgnm/mdns-browser/pull/769))

- *(deps)* Update crate-ci/typos action to v1.30.1 ([#772](https://github.com/hrzlgnm/mdns-browser/pull/772))

- *(deps)* Update dependency trunk to v0.21.8 ([#774](https://github.com/hrzlgnm/mdns-browser/pull/774))

- *(deps)* Update peter-evans/create-pull-request digest to 271a8d0 ([#773](https://github.com/hrzlgnm/mdns-browser/pull/773))

- *(deps)* Update actions/attest-build-provenance action to v2.2.3 ([#782](https://github.com/hrzlgnm/mdns-browser/pull/782))

- *(deps)* Update rust crate tokio to v1.44.0 ([#786](https://github.com/hrzlgnm/mdns-browser/pull/786))

- *(deps)* Lock file maintenance ([#787](https://github.com/hrzlgnm/mdns-browser/pull/787))

- *(deps)* Update rust crate serde to v1.0.219 ([#791](https://github.com/hrzlgnm/mdns-browser/pull/791))

- *(deps)* Update rust crate tauri-plugin-clipboard-manager to v2.2.2 ([#794](https://github.com/hrzlgnm/mdns-browser/pull/794))

- *(deps)* Update rust crate tauri-plugin-log to v2.3.0 ([#795](https://github.com/hrzlgnm/mdns-browser/pull/795))

- *(deps)* Update crate-ci/typos action to v1.30.2 ([#796](https://github.com/hrzlgnm/mdns-browser/pull/796))

- *(deps)* Update rust crate tauri-plugin-updater to v2.6.0 ([#797](https://github.com/hrzlgnm/mdns-browser/pull/797))

- *(deps)* Lock file maintenance ([#793](https://github.com/hrzlgnm/mdns-browser/pull/793))

- *(deps)* Update rust crate clap to v4.5.32 ([#801](https://github.com/hrzlgnm/mdns-browser/pull/801))

### Fixed

- Table layout and unify copy to clipboard toasting experience ([#789](https://github.com/hrzlgnm/mdns-browser/pull/789))

- Resolved service grid layout ([#790](https://github.com/hrzlgnm/mdns-browser/pull/790))

- Browsing added service types while browsing all ([#798](https://github.com/hrzlgnm/mdns-browser/pull/798))

- Bring back service type invalid on input feedback ([#799](https://github.com/hrzlgnm/mdns-browser/pull/799))

- Use Signal::get_untracked() in non reactive contexts ([#800](https://github.com/hrzlgnm/mdns-browser/pull/800))

- Workaround not being able to set autocapitalize attribute to inputs ([#803](https://github.com/hrzlgnm/mdns-browser/pull/803))

- Layout issues on android ([#804](https://github.com/hrzlgnm/mdns-browser/pull/804))

## [0.10.12] - 2025-02-19 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.10.11...mdns-browser-v0.10.12)

### Changed

- Fully migrate to baptiste0928/cargo-install for installing crates ([#724](https://github.com/hrzlgnm/mdns-browser/pull/724))

- Discard old drafts ([#742](https://github.com/hrzlgnm/mdns-browser/pull/742))

- Discard old drafts ([#743](https://github.com/hrzlgnm/mdns-browser/pull/743))

### Dependencies

- *(deps)* Update actions/setup-java digest to 3a4f6e1 ([#723](https://github.com/hrzlgnm/mdns-browser/pull/723))

- *(deps)* Update dependency leptosfmt to v0.1.33 ([#725](https://github.com/hrzlgnm/mdns-browser/pull/725))

- *(deps)* Update crate-ci/typos action to v1.29.5 ([#726](https://github.com/hrzlgnm/mdns-browser/pull/726))

- *(deps)* Update rust crate mdns-sd to v0.13.2 ([#728](https://github.com/hrzlgnm/mdns-browser/pull/728))

- *(deps)* Lock file maintenance ([#727](https://github.com/hrzlgnm/mdns-browser/pull/727))

- *(deps)* Update rust crate clap to v4.5.28 ([#729](https://github.com/hrzlgnm/mdns-browser/pull/729))

- *(deps)* Update rust crate tauri-plugin-updater to v2.5.0 ([#730](https://github.com/hrzlgnm/mdns-browser/pull/730))

- *(deps)* Update rust crate clap to v4.5.29 ([#733](https://github.com/hrzlgnm/mdns-browser/pull/733))

- *(deps)* Update crate-ci/typos action to v1.29.7 ([#736](https://github.com/hrzlgnm/mdns-browser/pull/736))

- *(deps)* Update dependency on uuid with explicit features set ([#735](https://github.com/hrzlgnm/mdns-browser/pull/735))

- *(deps)* Lock file maintenance ([#734](https://github.com/hrzlgnm/mdns-browser/pull/734))

- *(deps)* Lock file maintenance ([#737](https://github.com/hrzlgnm/mdns-browser/pull/737))

- *(deps)* Lock file maintenance ([#739](https://github.com/hrzlgnm/mdns-browser/pull/739))

- *(deps)* Update rust crate uuid to v1.13.2 ([#740](https://github.com/hrzlgnm/mdns-browser/pull/740))

- *(deps)* Update crate-ci/typos action to v1.29.8 ([#741](https://github.com/hrzlgnm/mdns-browser/pull/741))

- *(deps)* Update hugo19941994/delete-draft-releases action to v1.0.1 ([#744](https://github.com/hrzlgnm/mdns-browser/pull/744))

## [0.10.11] - 2025-01-28 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.10.10...mdns-browser-v0.10.11)

### Added

- Build linux bundles with ubuntu-22.04 ([#721](https://github.com/hrzlgnm/mdns-browser/pull/721))

## [0.10.10] - 2025-01-28 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.10.9...mdns-browser-v0.10.10)

### Dependencies

- *(deps)* Update dependency trunk to v0.21.7 ([#707](https://github.com/hrzlgnm/mdns-browser/pull/707))

- *(deps)* Update actions/attest-build-provenance action to v2.2.0 ([#708](https://github.com/hrzlgnm/mdns-browser/pull/708))

- *(deps)* Update actions/attest-sbom digest to 115c3be ([#709](https://github.com/hrzlgnm/mdns-browser/pull/709))

- *(deps)* Update anchore/sbom-action digest to f325610 ([#710](https://github.com/hrzlgnm/mdns-browser/pull/710))

- *(deps)* Update tauri-apps/tauri-action action to v0.5.19 ([#711](https://github.com/hrzlgnm/mdns-browser/pull/711))

- *(deps)* Update tauri monorepo ([#712](https://github.com/hrzlgnm/mdns-browser/pull/712))

- *(deps)* Update tauri monorepo ([#713](https://github.com/hrzlgnm/mdns-browser/pull/713))

- *(deps)* Lock file maintenance ([#714](https://github.com/hrzlgnm/mdns-browser/pull/714))

- *(deps)* Update rust crate tauri-plugin-clipboard-manager to v2.2.1 ([#715](https://github.com/hrzlgnm/mdns-browser/pull/715))

- *(deps)* Update rust crate tauri-plugin-updater to v2.4.0 ([#717](https://github.com/hrzlgnm/mdns-browser/pull/717))

- *(deps)* Update rust crate tauri-plugin-log to v2.2.1 ([#716](https://github.com/hrzlgnm/mdns-browser/pull/716))

- *(deps)* Update rust crate serde_json to v1.0.138 ([#718](https://github.com/hrzlgnm/mdns-browser/pull/718))

### Fixed

- Shorten text in version is already latest ([#719](https://github.com/hrzlgnm/mdns-browser/pull/719))

## [0.10.9] - 2025-01-20 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.10.8...mdns-browser-v0.10.9)

### Added

- Browse for added service types while browsing all ([#704](https://github.com/hrzlgnm/mdns-browser/pull/704))

### Dependencies

- *(deps)* Update rust crate serde_json to v1.0.136 ([#694](https://github.com/hrzlgnm/mdns-browser/pull/694))

- *(deps)* Update tauri monorepo ([#695](https://github.com/hrzlgnm/mdns-browser/pull/695))

- *(deps)* Update release-drafter/release-drafter action to v6.1.0 ([#696](https://github.com/hrzlgnm/mdns-browser/pull/696))

- *(deps)* Update rust crate tauri-plugin-opener to v2.2.5 ([#697](https://github.com/hrzlgnm/mdns-browser/pull/697))

- *(deps)* Update rust crate serde_json to v1.0.137 ([#698](https://github.com/hrzlgnm/mdns-browser/pull/698))

- *(deps)* Update dependency trunk to v0.21.6 ([#700](https://github.com/hrzlgnm/mdns-browser/pull/700))

- *(deps)* Lock file maintenance ([#699](https://github.com/hrzlgnm/mdns-browser/pull/699))

- *(deps)* Update taiki-e/cache-cargo-install-action action to v2.1.0 ([#701](https://github.com/hrzlgnm/mdns-browser/pull/701))

- *(deps)* Update rust crate clap to v4.5.27 ([#705](https://github.com/hrzlgnm/mdns-browser/pull/705))

## [0.10.8] - 2025-01-16 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.10.7...mdns-browser-v0.10.8)

### Added

- Add icon for switching between dark and light mode ([#692](https://github.com/hrzlgnm/mdns-browser/pull/692))

### Changed

- Migrate to winget-updater action ([#643](https://github.com/hrzlgnm/mdns-browser/pull/643))

- Fix dependency in winget publish workflow ([#645](https://github.com/hrzlgnm/mdns-browser/pull/645))

- Fix versioning in winget publish workflow ([#646](https://github.com/hrzlgnm/mdns-browser/pull/646))

- Fix versioning in winget publish workflow

- Manually extract short version

- Fix passing token to komac

- Remove unintendedly added input args

- Update komac version to 2.8.0

- Set ws_protocol to "ws" in trunk config ([#656](https://github.com/hrzlgnm/mdns-browser/pull/656))

- Add badges to readme ([#676](https://github.com/hrzlgnm/mdns-browser/pull/676))

- Fix clippy warning about redundant map_or usage ([#678](https://github.com/hrzlgnm/mdns-browser/pull/678))

- Drop Retry on Failure Workflow as it doesn't work as intended ([#679](https://github.com/hrzlgnm/mdns-browser/pull/679))

### Dependencies

- *(deps)* Update dependency ubuntu to v24 ([#644](https://github.com/hrzlgnm/mdns-browser/pull/644))

- *(deps)* Update tauri-apps/tauri-action action to v0.5.18 ([#647](https://github.com/hrzlgnm/mdns-browser/pull/647))

- *(deps)* Update rust crate serde_json to v1.0.134 ([#648](https://github.com/hrzlgnm/mdns-browser/pull/648))

- *(deps)* Update rust crate thiserror to v2.0.9 ([#649](https://github.com/hrzlgnm/mdns-browser/pull/649))

- *(deps)* Lock file maintenance ([#650](https://github.com/hrzlgnm/mdns-browser/pull/650))

- *(deps)* Update peter-evans/create-pull-request digest to 67ccf78 ([#654](https://github.com/hrzlgnm/mdns-browser/pull/654))

- *(deps)* Update baptiste0928/cargo-install digest to bd2e567 ([#653](https://github.com/hrzlgnm/mdns-browser/pull/653))

- *(deps)* Update rust crate serde to v1.0.217 ([#655](https://github.com/hrzlgnm/mdns-browser/pull/655))

- *(deps)* Lock file maintenance ([#657](https://github.com/hrzlgnm/mdns-browser/pull/657))

- *(deps)* Update crate-ci/typos action to v1.29.0 ([#658](https://github.com/hrzlgnm/mdns-browser/pull/658))

- *(deps)* Update crate-ci/typos action to v1.29.1 ([#660](https://github.com/hrzlgnm/mdns-browser/pull/660))

- *(deps)* Update tauri monorepo ([#661](https://github.com/hrzlgnm/mdns-browser/pull/661))

- *(deps)* Update crate-ci/typos action to v1.29.3 ([#662](https://github.com/hrzlgnm/mdns-browser/pull/662))

- *(deps)* Update crate-ci/typos action to v1.29.4 ([#663](https://github.com/hrzlgnm/mdns-browser/pull/663))

- *(deps)* Update dependency tauri-cli to v2.2.1 ([#664](https://github.com/hrzlgnm/mdns-browser/pull/664))

- *(deps)* Update dependency tauri-cli to v2.2.2 ([#665](https://github.com/hrzlgnm/mdns-browser/pull/665))

- *(deps)* Update rust crate tauri-plugin-opener to v2.2.3 ([#668](https://github.com/hrzlgnm/mdns-browser/pull/668))

- *(deps)* Update rust crate tauri-plugin-updater to v2.3.1 ([#669](https://github.com/hrzlgnm/mdns-browser/pull/669))

- *(deps)* Lock file maintenance ([#667](https://github.com/hrzlgnm/mdns-browser/pull/667))

- *(deps)* Update baptiste0928/cargo-install digest to 91c5da1 ([#666](https://github.com/hrzlgnm/mdns-browser/pull/666))

- *(deps)* Update rust crate clap to v4.5.24 ([#671](https://github.com/hrzlgnm/mdns-browser/pull/671))

- *(deps)* Update rust crate serde_json to v1.0.135 ([#673](https://github.com/hrzlgnm/mdns-browser/pull/673))

- *(deps)* Update rust crate thiserror to v2.0.10 ([#675](https://github.com/hrzlgnm/mdns-browser/pull/675))

- *(deps)* Update rust crate tokio to v1.43.0 ([#674](https://github.com/hrzlgnm/mdns-browser/pull/674))

- *(deps)* Update softprops/action-gh-release digest to c95fe14 ([#670](https://github.com/hrzlgnm/mdns-browser/pull/670))

- *(deps)* Update rust crate clap to v4.5.25 ([#677](https://github.com/hrzlgnm/mdns-browser/pull/677))

- *(deps)* Update rust crate clap to v4.5.26 ([#680](https://github.com/hrzlgnm/mdns-browser/pull/680))

- *(deps)* Update actions/upload-artifact action to v4.6.0 ([#685](https://github.com/hrzlgnm/mdns-browser/pull/685))

- *(deps)* Update tauri monorepo ([#684](https://github.com/hrzlgnm/mdns-browser/pull/684))

- *(deps)* Update rust crate thiserror to v2.0.11 ([#686](https://github.com/hrzlgnm/mdns-browser/pull/686))

- *(deps)* Update rust crate log to v0.4.24 ([#682](https://github.com/hrzlgnm/mdns-browser/pull/682))

- *(deps)* Update dependency tauri-cli to v2.2.4 ([#687](https://github.com/hrzlgnm/mdns-browser/pull/687))

- *(deps)* Lock file maintenance ([#688](https://github.com/hrzlgnm/mdns-browser/pull/688))

- *(deps)* Update rust crate tauri to v2.2.2 ([#689](https://github.com/hrzlgnm/mdns-browser/pull/689))

- *(deps)* Update rust crate tauri-plugin-opener to v2.2.4 ([#690](https://github.com/hrzlgnm/mdns-browser/pull/690))

- *(deps)* Update rust crate log to v0.4.25 ([#691](https://github.com/hrzlgnm/mdns-browser/pull/691))

## [0.10.7] - 2024-12-18 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.10.6...mdns-browser-v0.10.7)

### Added

- Unify handling of trailing dot when copying to clipboard ([#641](https://github.com/hrzlgnm/mdns-browser/pull/641))

### Changed

- Migrate to baptiste0928/cargo-install action for installing tools ([#639](https://github.com/hrzlgnm/mdns-browser/pull/639))

- Fix renovate config ([#640](https://github.com/hrzlgnm/mdns-browser/pull/640))

### Dependencies

- *(deps)* Update actions/upload-artifact action to v4.5.0 ([#632](https://github.com/hrzlgnm/mdns-browser/pull/632))

- *(deps)* Update rust crate thiserror to v2.0.8 ([#637](https://github.com/hrzlgnm/mdns-browser/pull/637))

- *(deps)* Update actions/setup-java digest to 7a6d8a8 ([#638](https://github.com/hrzlgnm/mdns-browser/pull/638))

## [0.10.5] - 2024-12-17 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.10.4...mdns-browser-v0.10.5)

### Added

- Also use opener plugin on android ([#619](https://github.com/hrzlgnm/mdns-browser/pull/619))

- Add toast when text is copied to clipboard and use default cursor ([#625](https://github.com/hrzlgnm/mdns-browser/pull/625))

- Only show toast about copied text on desktop platforms ([#627](https://github.com/hrzlgnm/mdns-browser/pull/627))

### Changed

- Install trunk without `evil` features ([#626](https://github.com/hrzlgnm/mdns-browser/pull/626))

- Ci runs tests only on macos runners ([#629](https://github.com/hrzlgnm/mdns-browser/pull/629))

### Dependencies

- *(deps)* Update rust crate tauri-plugin-updater to v2.3.0 ([#612](https://github.com/hrzlgnm/mdns-browser/pull/612))

- *(deps)* Update rust crate tauri-plugin-opener to v2.2.1 ([#611](https://github.com/hrzlgnm/mdns-browser/pull/611))

- *(deps)* Update tauri-apps/tauri-action action to v0.5.17 ([#613](https://github.com/hrzlgnm/mdns-browser/pull/613))

- *(deps)* Update rust crate serde to v1.0.216 ([#614](https://github.com/hrzlgnm/mdns-browser/pull/614))

- *(deps)* Update crate-ci/typos action to v1.28.3 ([#615](https://github.com/hrzlgnm/mdns-browser/pull/615))

- *(deps)* Update rust crate thiserror to v2.0.7 ([#617](https://github.com/hrzlgnm/mdns-browser/pull/617))

- *(deps)* Update anchore/sbom-action digest to df80a98 ([#616](https://github.com/hrzlgnm/mdns-browser/pull/616))

- *(deps)* Update rust crate tauri-plugin-opener to v2.2.2 ([#618](https://github.com/hrzlgnm/mdns-browser/pull/618))

- *(deps)* Update rust crate mdns-sd to 0.13.0 ([#621](https://github.com/hrzlgnm/mdns-browser/pull/621))

- *(deps)* Lock file maintenance ([#620](https://github.com/hrzlgnm/mdns-browser/pull/620))

- *(deps)* Update dependency trunk to v0.21.5 ([#622](https://github.com/hrzlgnm/mdns-browser/pull/622))

- *(deps)* Update crate-ci/typos action to v1.28.4 ([#623](https://github.com/hrzlgnm/mdns-browser/pull/623))

- *(deps)* Update rust crate mdns-sd to v0.13.1 ([#624](https://github.com/hrzlgnm/mdns-browser/pull/624))

- *(deps)* Pin baptiste0928/cargo-install action to 904927d ([#628](https://github.com/hrzlgnm/mdns-browser/pull/628))

## [0.10.4] - 2024-12-09 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.10.3...mdns-browser-v0.10.4)

### Added

- Disable autocapitalize attribute in quick-filter input ([#608](https://github.com/hrzlgnm/mdns-browser/pull/608))

### Dependencies

- *(deps)* Update actions/attest-build-provenance action to v2.1.0 ([#606](https://github.com/hrzlgnm/mdns-browser/pull/606))

- *(deps)* Update actions/attest-sbom digest to cbfd002 ([#609](https://github.com/hrzlgnm/mdns-browser/pull/609))

## [0.10.3] - 2024-12-09 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.10.2...mdns-browser-v0.10.3)

### Fixed

- Only use opener plugin on desktop platforms ([#605](https://github.com/hrzlgnm/mdns-browser/pull/605))

## [0.10.2] - 2024-12-09 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.10.1...mdns-browser-v0.10.2)

### Added

- Allow quick filtering resolved services ([#599](https://github.com/hrzlgnm/mdns-browser/pull/599))

### Changed

- Migrate to opener plugin for opening url ([#602](https://github.com/hrzlgnm/mdns-browser/pull/602))

### Dependencies

- *(deps)* Update rust crate thiserror to v2.0.6 ([#591](https://github.com/hrzlgnm/mdns-browser/pull/591))

- *(deps)* Lock file maintenance ([#592](https://github.com/hrzlgnm/mdns-browser/pull/592))

- *(deps)* Update rust crate tauri-plugin-log to v2.0.4 ([#594](https://github.com/hrzlgnm/mdns-browser/pull/594))

- *(deps)* Update rust crate chrono to v0.4.39 ([#593](https://github.com/hrzlgnm/mdns-browser/pull/593))

- *(deps)* Update rust crate tauri-plugin-log to v2.2.0 ([#598](https://github.com/hrzlgnm/mdns-browser/pull/598))

- *(deps)* Update rust crate tauri-plugin-updater to v2.2.0 ([#601](https://github.com/hrzlgnm/mdns-browser/pull/601))

- *(deps)* Update rust crate tauri-plugin-clipboard-manager to v2.2.0 ([#597](https://github.com/hrzlgnm/mdns-browser/pull/597))

## [0.10.1] - 2024-12-08 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.10.0...mdns-browser-v0.10.1)

### Added

- Browse all if no service is selected ([#586](https://github.com/hrzlgnm/mdns-browser/pull/586))

- Sort resolved services by updated timestamp reverse ([#587](https://github.com/hrzlgnm/mdns-browser/pull/587))

- Allow sorting resolved services by fields ([#589](https://github.com/hrzlgnm/mdns-browser/pull/589))

### Dependencies

- *(deps)* Update rust crate clap to v4.5.23 ([#583](https://github.com/hrzlgnm/mdns-browser/pull/583))

- *(deps)* Update actions/attest-build-provenance action to v2.0.1 ([#585](https://github.com/hrzlgnm/mdns-browser/pull/585))

- *(deps)* Update actions/attest-sbom digest to 34581d8 ([#584](https://github.com/hrzlgnm/mdns-browser/pull/584))

- *(deps)* Update rust crate thiserror to v2.0.5 ([#588](https://github.com/hrzlgnm/mdns-browser/pull/588))

## [0.10.0] - 2024-12-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.9.10...mdns-browser-v0.10.0)

### Added

- Allow browsing for all found service types ([#575](https://github.com/hrzlgnm/mdns-browser/pull/575))

### Dependencies

- *(deps)* Update rust crate js-sys to v0.3.73 ([#563](https://github.com/hrzlgnm/mdns-browser/pull/563))

- *(deps)* Update rust crate js-sys to v0.3.74 ([#564](https://github.com/hrzlgnm/mdns-browser/pull/564))

- *(deps)* Lock file maintenance ([#567](https://github.com/hrzlgnm/mdns-browser/pull/567))

- *(deps)* Update rust crate tauri-plugin-updater to v2.1.0 ([#568](https://github.com/hrzlgnm/mdns-browser/pull/568))

- *(deps)* Update crate-ci/typos action to v1.28.2 ([#569](https://github.com/hrzlgnm/mdns-browser/pull/569))

- *(deps)* Update rust crate tauri-plugin-log to v2.0.3 ([#570](https://github.com/hrzlgnm/mdns-browser/pull/570))

- *(deps)* Update tauri-apps/tauri-action action to v0.5.16 ([#572](https://github.com/hrzlgnm/mdns-browser/pull/572))

- *(deps)* Update rust crate tokio to v1.42.0 ([#574](https://github.com/hrzlgnm/mdns-browser/pull/574))

- *(deps)* Update rust crate thiserror to v2.0.4 ([#573](https://github.com/hrzlgnm/mdns-browser/pull/573))

- *(deps)* Update rust crate clap to v4.5.22 ([#576](https://github.com/hrzlgnm/mdns-browser/pull/576))

- *(deps)* Update actions/attest-sbom action to v2 ([#578](https://github.com/hrzlgnm/mdns-browser/pull/578))

- *(deps)* Update actions/attest-build-provenance action to v2 ([#577](https://github.com/hrzlgnm/mdns-browser/pull/577))

## [0.9.10] - 2024-11-26 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.9.9...mdns-browser-v0.9.10)

### Added

- Show loading animation while verify timeout is not over ([#560](https://github.com/hrzlgnm/mdns-browser/pull/560))

### Dependencies

- *(deps)* Update crate-ci/typos action to v1.28.0 ([#556](https://github.com/hrzlgnm/mdns-browser/pull/556))

- *(deps)* Update crate-ci/typos action to v1.28.1 ([#559](https://github.com/hrzlgnm/mdns-browser/pull/559))

### Fixed

- Pass full instance name correctly to verify ([#557](https://github.com/hrzlgnm/mdns-browser/pull/557))

## [0.9.9] - 2024-11-25 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.9.8...mdns-browser-v0.9.9)

### Added

- Use material design icons ([#549](https://github.com/hrzlgnm/mdns-browser/pull/549))

- Allow for verifying a service instance ([#550](https://github.com/hrzlgnm/mdns-browser/pull/550))

### Changed

- Use published as trigger for bumping version ([#541](https://github.com/hrzlgnm/mdns-browser/pull/541))

- Pin winget-releaser to v2 ([#542](https://github.com/hrzlgnm/mdns-browser/pull/542))

### Dependencies

- *(deps)* Pin vedantmgoyal9/winget-releaser action to 93fd8b6 ([#543](https://github.com/hrzlgnm/mdns-browser/pull/543))

- *(deps)* Update rust crate serde_json to v1.0.133 ([#544](https://github.com/hrzlgnm/mdns-browser/pull/544))

- *(deps)* Lock file maintenance ([#545](https://github.com/hrzlgnm/mdns-browser/pull/545))

- *(deps)* Update rust crate icondata to 0.5.0 ([#546](https://github.com/hrzlgnm/mdns-browser/pull/546))

- *(deps)* Update anchore/sbom-action digest to 55dc4ee ([#551](https://github.com/hrzlgnm/mdns-browser/pull/551))

- *(deps)* Update dependency cargo-auditable to v0.6.6 ([#552](https://github.com/hrzlgnm/mdns-browser/pull/552))

- *(deps)* Update rust crate mdns-sd to 0.12.0 ([#553](https://github.com/hrzlgnm/mdns-browser/pull/553))

- *(deps)* Lock file maintenance ([#554](https://github.com/hrzlgnm/mdns-browser/pull/554))

## [0.9.8] - 2024-11-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.9.7...mdns-browser-v0.9.8)

### Changed

- Drop rust caches as those cause building issues ([#534](https://github.com/hrzlgnm/mdns-browser/pull/534))

- Sign windows bundle with a self signed cert ([#538](https://github.com/hrzlgnm/mdns-browser/pull/538))

### Dependencies

- *(deps)* Update rust crate serde to v1.0.215 ([#535](https://github.com/hrzlgnm/mdns-browser/pull/535))

- *(deps)* Update rust crate clap to v4.5.21 ([#537](https://github.com/hrzlgnm/mdns-browser/pull/537))

## [0.9.7] - 2024-11-11 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.9.5...mdns-browser-v0.9.7)

### Changed

- Refactor to use expect instead of unwrap ([#486](https://github.com/hrzlgnm/mdns-browser/pull/486))

- Sign Commits of Bump Version PRs ([#487](https://github.com/hrzlgnm/mdns-browser/pull/487))

- Properly Sign Commits in Bump Version PRs ([#489](https://github.com/hrzlgnm/mdns-browser/pull/489))

- Allow for Running Release Drafter Manually ([#491](https://github.com/hrzlgnm/mdns-browser/pull/491))

- Auto Merge Version Bump PRs ([#493](https://github.com/hrzlgnm/mdns-browser/pull/493))

- Set Labels in Bump Version PRs

- Bump Version ([#496](https://github.com/hrzlgnm/mdns-browser/pull/496))

- Use PAT in Auto Bump PRs ([#498](https://github.com/hrzlgnm/mdns-browser/pull/498))

- Back to 0.9.6 ([#500](https://github.com/hrzlgnm/mdns-browser/pull/500))

- Exclude Labels in Releases ([#501](https://github.com/hrzlgnm/mdns-browser/pull/501))

- No Auto Merge for Auto Bump PRs ([#503](https://github.com/hrzlgnm/mdns-browser/pull/503))

- Retry Workflows on Failure in Publish or Builds on Branch main ([#505](https://github.com/hrzlgnm/mdns-browser/pull/505))

- Tweak Release Drafter Settings ([#506](https://github.com/hrzlgnm/mdns-browser/pull/506))

- Align the Android Artifact Naming to Other Artifacts ([#514](https://github.com/hrzlgnm/mdns-browser/pull/514))

- Add screenshots ([#516](https://github.com/hrzlgnm/mdns-browser/pull/516))

- Align wasm opt level with cargo

- Bump crate thiserror to v2.0.0 ([#523](https://github.com/hrzlgnm/mdns-browser/pull/523))

### Dependencies

- *(deps)* Pin peter-evans/enable-pull-request-automerge action to a660677 ([#494](https://github.com/hrzlgnm/mdns-browser/pull/494))

- *(deps)* Update rust crate thiserror to v1.0.67 ([#507](https://github.com/hrzlgnm/mdns-browser/pull/507))

- *(deps)* Lock file maintenance ([#508](https://github.com/hrzlgnm/mdns-browser/pull/508))

- *(deps)* Update rust crate thiserror to v1.0.68 ([#510](https://github.com/hrzlgnm/mdns-browser/pull/510))

- *(deps)* Update anchore/sbom-action digest to fc46e51 ([#511](https://github.com/hrzlgnm/mdns-browser/pull/511))

- *(deps)* Update actions/attest-build-provenance action to v1.4.4 ([#512](https://github.com/hrzlgnm/mdns-browser/pull/512))

- *(deps)* Update rust crate tauri-plugin-clipboard-manager to v2.0.2 ([#513](https://github.com/hrzlgnm/mdns-browser/pull/513))

- *(deps)* Update rust crate tauri-plugin-log to v2.0.2 ([#515](https://github.com/hrzlgnm/mdns-browser/pull/515))

- *(deps)* Update crate-ci/typos action to v1.27.1 ([#517](https://github.com/hrzlgnm/mdns-browser/pull/517))

- *(deps)* Update dependency trunk to v0.21.3 ([#518](https://github.com/hrzlgnm/mdns-browser/pull/518))

- *(deps)* Update crate-ci/typos action to v1.27.2 ([#519](https://github.com/hrzlgnm/mdns-browser/pull/519))

- *(deps)* Update dependency trunk to v0.21.4 ([#521](https://github.com/hrzlgnm/mdns-browser/pull/521))

- *(deps)* Update rust crate tokio to v1.41.1 ([#522](https://github.com/hrzlgnm/mdns-browser/pull/522))

- *(deps)* Update crate-ci/typos action to v1.27.3 ([#524](https://github.com/hrzlgnm/mdns-browser/pull/524))

- *(deps)* Update rust crate thiserror to v2.0.1 ([#525](https://github.com/hrzlgnm/mdns-browser/pull/525))

- *(deps)* Update tauri monorepo ([#526](https://github.com/hrzlgnm/mdns-browser/pull/526))

- *(deps)* Update rust crate thiserror to v2.0.2 ([#528](https://github.com/hrzlgnm/mdns-browser/pull/528))

- *(deps)* Update android-actions/setup-android digest to 9fc6c4e ([#527](https://github.com/hrzlgnm/mdns-browser/pull/527))

- *(deps)* Update rust crate thiserror to v2.0.3 ([#529](https://github.com/hrzlgnm/mdns-browser/pull/529))

- *(deps)* Update dependency cargo-auditable to v0.6.5 ([#531](https://github.com/hrzlgnm/mdns-browser/pull/531))

- *(deps)* Update rust crate tauri to v2.1.1 ([#532](https://github.com/hrzlgnm/mdns-browser/pull/532))

- *(deps)* Lock file maintenance ([#530](https://github.com/hrzlgnm/mdns-browser/pull/530))

## [0.9.5] - 2024-11-02 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.9.4...mdns-browser-v0.9.5)

### Added

- Improve workflow when stopping a browse ([#483](https://github.com/hrzlgnm/mdns-browser/pull/483))

### Changed

- Treat warnings as errors, remove unused crate, fix warning about unused import ([#480](https://github.com/hrzlgnm/mdns-browser/pull/480))

- Use typos-action for checking spelling mistakes ([#481](https://github.com/hrzlgnm/mdns-browser/pull/481))

- Move treat warnings as error flag to config ([#484](https://github.com/hrzlgnm/mdns-browser/pull/484))

### Dependencies

- *(deps)* Update softprops/action-gh-release digest to e7a8f85 ([#478](https://github.com/hrzlgnm/mdns-browser/pull/478))

- *(deps)* Update rust crate thiserror to v1.0.66 ([#479](https://github.com/hrzlgnm/mdns-browser/pull/479))

- *(deps)* Pin crate-ci/typos action to d01f29c ([#482](https://github.com/hrzlgnm/mdns-browser/pull/482))

## [0.9.4] - 2024-10-30 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.9.3...mdns-browser-v0.9.4)

### Changed

- Fix typo in release drafter template ([#471](https://github.com/hrzlgnm/mdns-browser/pull/471))

- Auto focus delay 5s to actually show it after 3s ([#473](https://github.com/hrzlgnm/mdns-browser/pull/473))

- Share constants between frontend and backend ([#474](https://github.com/hrzlgnm/mdns-browser/pull/474))

- Share models between backend and frontend ([#475](https://github.com/hrzlgnm/mdns-browser/pull/475))

- Tweak release settings and drop unneeded comments ([#476](https://github.com/hrzlgnm/mdns-browser/pull/476))

### Dependencies

- *(deps)* Update dependency trunk to v0.21.2 ([#472](https://github.com/hrzlgnm/mdns-browser/pull/472))

## [0.9.3] - 2024-10-29 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.9.2...mdns-browser-v0.9.3)

### Changed

- Enable debug log in before dev command ([#464](https://github.com/hrzlgnm/mdns-browser/pull/464))

- Increase splash screen time to 2s and message delay by roughly… ([#465](https://github.com/hrzlgnm/mdns-browser/pull/465))

### Dependencies

- *(deps)* Lock file maintenance ([#462](https://github.com/hrzlgnm/mdns-browser/pull/462))

- *(deps)* Lock file maintenance ([#467](https://github.com/hrzlgnm/mdns-browser/pull/467))

- *(deps)* Update rust crate serde to v1.0.214 ([#468](https://github.com/hrzlgnm/mdns-browser/pull/468))

- *(deps)* Update anchore/sbom-action digest to 251a468 ([#469](https://github.com/hrzlgnm/mdns-browser/pull/469))

### Fixed

- Attempt to fix loading ends up with a blank/white screen ([#466](https://github.com/hrzlgnm/mdns-browser/pull/466))

## [0.9.2] - 2024-10-26 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.9.1...mdns-browser-v0.9.2)

### Added

- Tweak metrics send interval to 3 seconds ([#460](https://github.com/hrzlgnm/mdns-browser/pull/460))

### Changed

- Enable signoff of version bump commits ([#450](https://github.com/hrzlgnm/mdns-browser/pull/450))

- Remap path prefix for reproducible builds ([#451](https://github.com/hrzlgnm/mdns-browser/pull/451))

- Add missing build dependency ([#454](https://github.com/hrzlgnm/mdns-browser/pull/454))

- Add privacy statement ([#457](https://github.com/hrzlgnm/mdns-browser/pull/457))

- Add link to privacy statement ([#458](https://github.com/hrzlgnm/mdns-browser/pull/458))

### Dependencies

- *(deps)* Update actions/setup-java digest to 8df1039 ([#452](https://github.com/hrzlgnm/mdns-browser/pull/452))

### Fixed

- Workaround  window sometimes only showing a white background ([#459](https://github.com/hrzlgnm/mdns-browser/pull/459))

## [0.9.1] - 2024-10-23 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.9.0...mdns-browser-v0.9.1)

### Added

- Migrate snapcraft spec to own repo ([#429](https://github.com/hrzlgnm/mdns-browser/pull/429))

### Changed

- *(snap)* Build from deb

- *(snap)* Specify stage packages

- *(snap)* Remove layout specficiation

- *(snap)* Fix version and icon

- *(snap)* Add icon, and fix other properties

- *(snap)* Correct license and set website

- *(docs)* Add snap

- Drop snap ([#431](https://github.com/hrzlgnm/mdns-browser/pull/431))

- Overhaul readme and building instructions ([#432](https://github.com/hrzlgnm/mdns-browser/pull/432))

- Label docs/ branches as documentation and add those to own sec… ([#439](https://github.com/hrzlgnm/mdns-browser/pull/439))

- Tune pr labeler config ([#445](https://github.com/hrzlgnm/mdns-browser/pull/445))

### Dependencies

- *(deps)* Lock file maintenance ([#426](https://github.com/hrzlgnm/mdns-browser/pull/426))

- *(deps)* Update tauri monorepo

- *(deps)* Update anchore/sbom-action digest to 1ca97d9 ([#430](https://github.com/hrzlgnm/mdns-browser/pull/430))

- *(deps)* Update rust crate serde to v1.0.211

- *(deps)* Update rust crate tokio to v1.41.0

- *(deps)* Update rust crate serde to v1.0.212

- *(deps)* Update rust crate thiserror to v1.0.65 ([#440](https://github.com/hrzlgnm/mdns-browser/pull/440))

- *(deps)* Update rust crate serde to v1.0.213 ([#441](https://github.com/hrzlgnm/mdns-browser/pull/441))

- *(deps)* Update actions/checkout action to v4.2.2 ([#446](https://github.com/hrzlgnm/mdns-browser/pull/446))

- *(deps)* Update actions/checkout digest to 11bd719 ([#447](https://github.com/hrzlgnm/mdns-browser/pull/447))

### Fixed

- Move copy to clipboard button to front of text ([#437](https://github.com/hrzlgnm/mdns-browser/pull/437))

- Keep metrics sorted by name ([#444](https://github.com/hrzlgnm/mdns-browser/pull/444))

- Add feedback to the user in case no update is available ([#448](https://github.com/hrzlgnm/mdns-browser/pull/448))

### Maintenance

- *(ci)* Allow dispatching auto bump pr workflow

- *(ci)* Auto bump version on prerelease as releases are now drafte… ([#424](https://github.com/hrzlgnm/mdns-browser/pull/424))

## [0.9.0] - 2024-10-20 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.8.13...mdns-browser-v0.9.0)

### Added

- Package license file ([#407](https://github.com/hrzlgnm/mdns-browser/pull/407))

- Drop appimage bundle and v1 compatible updater ([#409](https://github.com/hrzlgnm/mdns-browser/pull/409))

- Add bundling of rpm ([#412](https://github.com/hrzlgnm/mdns-browser/pull/412))

- Don show check for update if auto update is not supported ([#414](https://github.com/hrzlgnm/mdns-browser/pull/414))

### Changed

- *(snap)* Add snapcraft.yaml

- *(snap)* Ensure proper rust toolchain is installed

- *(snap)* Set architectures to amd64 only

- *(snap)* More explicit architecture specification

- *(snap)* Use core24 and set platforms to amd64 only

- *(snap)* Fix architecture spelling

- *(snap)* Fix typo when building the bundle

- *(snap)* Build the bundle for real this time

- *(snap)* Pick up the deb from the correct directory

- Tweak pr labeler and release drafter settings

### Dependencies

- *(deps)* Update rust crate serde_json to v1.0.130

- *(deps)* Pin dependencies ([#399](https://github.com/hrzlgnm/mdns-browser/pull/399))

- *(deps)* Update rust crate serde_json to v1.0.131

- *(deps)* Update dependency cargo-make to v0.37.23

- *(deps)* Update rust crate serde_json to v1.0.132

- *(deps)* Update rust crate tauri-plugin-shell to v2.0.2

- *(deps)* Update rust crate tauri to v2.0.5

### Maintenance

- *(ci)* Add release drafter workflow ([#398](https://github.com/hrzlgnm/mdns-browser/pull/398))

- *(ci)* Draft prereleases ([#400](https://github.com/hrzlgnm/mdns-browser/pull/400))

- *(ci)* Release drafter things ([#401](https://github.com/hrzlgnm/mdns-browser/pull/401))

- *(ci)* Fix release drafter permissions ([#402](https://github.com/hrzlgnm/mdns-browser/pull/402))

- *(ci)* Remove include labels spec ([#403](https://github.com/hrzlgnm/mdns-browser/pull/403))

- *(ci)* Pr-labeler

- *(ci)* Fix pr labeling and cleanup release drafting ([#416](https://github.com/hrzlgnm/mdns-browser/pull/416))

- *(ci)* Use label "bug" for fixed bugs when drafting releases ([#417](https://github.com/hrzlgnm/mdns-browser/pull/417))

- *(ci)* Tweak release drafter settings ([#418](https://github.com/hrzlgnm/mdns-browser/pull/418))

- *(ci)* Add fixed sections to release draft ([#419](https://github.com/hrzlgnm/mdns-browser/pull/419))

- *(ci)* Add escaping for fixed sections in release drafter ([#420](https://github.com/hrzlgnm/mdns-browser/pull/420))

- *(ci)* Tweak release drafter ([#421](https://github.com/hrzlgnm/mdns-browser/pull/421))

- *(ci)* Add missing new line to footer ([#422](https://github.com/hrzlgnm/mdns-browser/pull/422))

## [0.8.13] - 2024-10-17 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.8.12...mdns-browser-v0.8.13)

### Changed

- *(templates)* Steal release drafter template ([#358](https://github.com/hrzlgnm/mdns-browser/pull/358))

- *(renovate)* Downgrade tauri-cli for testing whether renovate custom manager works

- *(trunk)* Address deprecation of serve.address in Trunk.toml ([#393](https://github.com/hrzlgnm/mdns-browser/pull/393))

### Dependencies

- *(deps)* Update actions/upload-artifact action to v4.4.1

- *(deps)* Update actions/checkout digest to eef6144 ([#350](https://github.com/hrzlgnm/mdns-browser/pull/350))

- *(deps)* Update rust crate tauri to v2.0.2

- *(deps)* Update rust crate clap to v4.5.20

- *(deps)* Update actions/upload-artifact action to v4.4.2

- *(deps)* Update actions/upload-artifact action to v4.4.3

- *(deps)* Update rust crate js-sys to v0.3.71

- *(deps)* Update rust crate js-sys to v0.3.72

- *(deps)* Update swatinem/rust-cache action to v2.7.5

- *(deps)* Update anchore/sbom-action digest to f5e124a ([#361](https://github.com/hrzlgnm/mdns-browser/pull/361))

- *(deps)* Update rust crate tauri to v2.0.3

- *(deps)* Bump tauri cli to 2.0.3 ([#367](https://github.com/hrzlgnm/mdns-browser/pull/367)) ([#364](https://github.com/hrzlgnm/mdns-browser/pull/364))

- *(deps)* Lock file maintenance ([#371](https://github.com/hrzlgnm/mdns-browser/pull/371))

- *(deps)* Update rust crate tauri to v2.0.4

- *(deps)* Update anchore/sbom-action digest to 8d0a650 ([#373](https://github.com/hrzlgnm/mdns-browser/pull/373))

- *(deps)* Update dependency cargo-make to v0.37.22

- *(deps)* Update dependency tauri-cli to v2.0.3 ([#377](https://github.com/hrzlgnm/mdns-browser/pull/377))

- *(deps)* Update dependency trunk to v0.21.1

- *(deps)* Pin actions/github-script action to 60a0d83 ([#387](https://github.com/hrzlgnm/mdns-browser/pull/387))

- *(deps)* Update rust crate serde_json to v1.0.129

### Fixed

- *(renovate)* Fix current value template ([#369](https://github.com/hrzlgnm/mdns-browser/pull/369))

- *(renovate)* Use matchStringStrategy any ([#383](https://github.com/hrzlgnm/mdns-browser/pull/383))

- *(ui)* Disable copy button for when a resolved record dies ([#392](https://github.com/hrzlgnm/mdns-browser/pull/392))

### Maintenance

- *(ci)* Set TAURI_ANDROID_PACKAGE_UNESCAPED ([#364](https://github.com/hrzlgnm/mdns-browser/pull/364))

- *(ci)* Build android on pushes to main and upload apk artifact ([#365](https://github.com/hrzlgnm/mdns-browser/pull/365))

- *(ci)* Always sign apk and upload as artifact if not publishing ([#366](https://github.com/hrzlgnm/mdns-browser/pull/366))

- *(ci)* Binstall trunk on windows instead of building ([#381](https://github.com/hrzlgnm/mdns-browser/pull/381))

- *(ci)* Install openssl via vpkg on windows ([#384](https://github.com/hrzlgnm/mdns-browser/pull/384))

- *(ci)* Tweak job names to be more concise and add leptosfmt check ([#385](https://github.com/hrzlgnm/mdns-browser/pull/385))

- *(ci)* Emojify step names ([#388](https://github.com/hrzlgnm/mdns-browser/pull/388))

## [0.8.12] - 2024-10-06 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.8.11...mdns-browser-v0.8.12)

### Added

- *(updater)* Install updates on demand only ([#343](https://github.com/hrzlgnm/mdns-browser/pull/343))

### Changed

- *(build-deps)* Update build dependencies ([#348](https://github.com/hrzlgnm/mdns-browser/pull/348))

### Dependencies

- *(deps)* Lock file maintenance ([#344](https://github.com/hrzlgnm/mdns-browser/pull/344))

## [0.8.11] - 2024-10-05 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.8.10...mdns-browser-v0.8.11)

### Dependencies

- *(deps)* Update rust crate futures to v0.3.31

### Maintenance

- *(ci)* Fix android app artifact naming ([#339](https://github.com/hrzlgnm/mdns-browser/pull/339))

- *(ci)* Establish rust cache in android builds ([#340](https://github.com/hrzlgnm/mdns-browser/pull/340))

## [0.8.10] - 2024-10-05 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.8.9...mdns-browser-v0.8.10)

### Maintenance

- *(ci)* Fix naming the android published artifact ([#336](https://github.com/hrzlgnm/mdns-browser/pull/336))

## [0.8.9] - 2024-10-05 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.8.8...mdns-browser-v0.8.9)

### Added

- *(open)* Use shell plugin with strict permissions for open ([#333](https://github.com/hrzlgnm/mdns-browser/pull/333))

### Maintenance

- *(ci)* Attest build provenance of android package ([#331](https://github.com/hrzlgnm/mdns-browser/pull/331))

## [0.8.8] - 2024-10-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.8.7...mdns-browser-v0.8.8)

### Changed

- *(icon)* Update icons using cargo tauri icon ([#321](https://github.com/hrzlgnm/mdns-browser/pull/321))

### Dependencies

- *(deps)* Pin swatinem/rust-cache action to 23bce25 ([#319](https://github.com/hrzlgnm/mdns-browser/pull/319))

- *(deps)* Update softprops/action-gh-release action to v2 ([#324](https://github.com/hrzlgnm/mdns-browser/pull/324))

- *(deps)* Pin dependencies ([#323](https://github.com/hrzlgnm/mdns-browser/pull/323))

### Fixed

- *(ui)* Fix layout issues on android ([#326](https://github.com/hrzlgnm/mdns-browser/pull/326))

### Maintenance

- *(ci)* Fix SBOM attestation ([#316](https://github.com/hrzlgnm/mdns-browser/pull/316))

- *(ci)* Cleanup naming in workflows ([#317](https://github.com/hrzlgnm/mdns-browser/pull/317))

- *(ci)* Establish rust cache ([#318](https://github.com/hrzlgnm/mdns-browser/pull/318))

- *(ci)* Drop dependabot ([#320](https://github.com/hrzlgnm/mdns-browser/pull/320))

- *(ci)* Add android build ([#322](https://github.com/hrzlgnm/mdns-browser/pull/322))

- *(ci)* Only save cache if running on main branch ([#325](https://github.com/hrzlgnm/mdns-browser/pull/325))

- *(ci)* Add apk signing and android publish workflow ([#328](https://github.com/hrzlgnm/mdns-browser/pull/328))

## [0.8.7] - 2024-10-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.8.6...mdns-browser-v0.8.7)

### Dependencies

- *(deps)* Pin dependencies ([#312](https://github.com/hrzlgnm/mdns-browser/pull/312))

### Maintenance

- *(ci)* Pass releaseName in publish workflow ([#314](https://github.com/hrzlgnm/mdns-browser/pull/314))

- *(ci)* Fix typo in reusable workflow

## [0.8.6] - 2024-10-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.8.5...mdns-browser-v0.8.6)

### Changed

- *(attest)* Introduce signed sbom ([#311](https://github.com/hrzlgnm/mdns-browser/pull/311))

### Maintenance

- *(ci)* Introduce reusable workflows ([#309](https://github.com/hrzlgnm/mdns-browser/pull/309))

- *(ci)* Fix uploading pr artifacts ([#310](https://github.com/hrzlgnm/mdns-browser/pull/310))

## [0.8.5] - 2024-10-03 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.8.4...mdns-browser-v0.8.5)

### Dependencies

- *(deps)* Update rust crate tauri-plugin-clipboard-manager to v2.0.1

- *(deps)* Lock file maintenance ([#307](https://github.com/hrzlgnm/mdns-browser/pull/307))

## [0.8.4] - 2024-10-03 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.8.3...mdns-browser-v0.8.4)

### Changed

- *(identifier)* Use identifier matching the github repository ([#303](https://github.com/hrzlgnm/mdns-browser/pull/303))

## [0.8.3] - 2024-10-03 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.8.2...mdns-browser-v0.8.3)

### Fixed

- *(conf)* Fix typo in product name ([#301](https://github.com/hrzlgnm/mdns-browser/pull/301))

## [0.8.2] - 2024-10-03 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.8.1...mdns-browser-v0.8.2)

### Added

- *(ui)* Add copy to clipboard button to texts ([#298](https://github.com/hrzlgnm/mdns-browser/pull/298))

### Dependencies

- *(deps)* Update tauri monorepo to v2.0.1

## [0.8.1] - 2024-10-02 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.8.0...mdns-browser-v0.8.1)

### Fixed

- *(compat)* Restore identifier < 0.8.0 to avoid issues with updates ([#295](https://github.com/hrzlgnm/mdns-browser/pull/295))

## [0.8.0] - 2024-10-02 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.17...mdns-browser-v0.8.0)

### Added

- Add updater plugin 2.0.0 support ([#289](https://github.com/hrzlgnm/mdns-browser/pull/289))

### Changed

- *(updater)* Add another fallback url for updates ([#288](https://github.com/hrzlgnm/mdns-browser/pull/288))

### Dependencies

- *(deps)* Update rust crate clap to v4.5.19

- *(deps)* Update tauri-apps/tauri-action action to v0.5.15

- *(deps)* Lock file maintenance ([#287](https://github.com/hrzlgnm/mdns-browser/pull/287))

## [0.7.17] - 2024-09-30 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.16...mdns-browser-v0.7.17)

### Changed

- *(bump)* Version 0.7.17 ([#280](https://github.com/hrzlgnm/mdns-browser/pull/280))

## [0.7.16] - 2024-09-30 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.15...mdns-browser-v0.7.16)

### Fixed

- *(attest)* Fix permissions ([#278](https://github.com/hrzlgnm/mdns-browser/pull/278))

## [0.7.15] - 2024-09-30 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.14...mdns-browser-v0.7.15)

### Added

- Add creation of sbom ([#255](https://github.com/hrzlgnm/mdns-browser/pull/255))

- *(renovate)* Enable custom manager for updating cached install tools ([#271](https://github.com/hrzlgnm/mdns-browser/pull/271))

- *(attest)* Add attestation provenance to releases ([#274](https://github.com/hrzlgnm/mdns-browser/pull/274))

### Changed

- Maintain lock files ([#264](https://github.com/hrzlgnm/mdns-browser/pull/264))

### Dependencies

- *(deps)* Update actions/upload-artifact action to v3.2.1

- *(deps)* Update actions/upload-artifact action to v4 ([#259](https://github.com/hrzlgnm/mdns-browser/pull/259))

- *(deps)* Pin dependencies ([#260](https://github.com/hrzlgnm/mdns-browser/pull/260))

- *(deps)* Update rust crate mdns-sd to v0.11.5

- *(deps)* Lock file maintenance ([#273](https://github.com/hrzlgnm/mdns-browser/pull/273))

- *(deps)* Pin actions/attest-build-provenance action to 1c608d1 ([#276](https://github.com/hrzlgnm/mdns-browser/pull/276))

### Maintenance

- *(ci)* Locked builds

- *(ci)* Auditable builds ([#265](https://github.com/hrzlgnm/mdns-browser/pull/265))

- *(ci)* Eliminate direct usage of rustup ([#266](https://github.com/hrzlgnm/mdns-browser/pull/266))

- *(ci)* Install cached cargo-auditable v0.6.4 ([#270](https://github.com/hrzlgnm/mdns-browser/pull/270))

- *(ci)* Add package versions to tools ([#272](https://github.com/hrzlgnm/mdns-browser/pull/272))

## [0.7.14] - 2024-09-20 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.13...mdns-browser-v0.7.14)

### Added

- *(ui)* Make input field min 320px wide ([#248](https://github.com/hrzlgnm/mdns-browser/pull/248))

- *(about)* Add about with links to github ([#249](https://github.com/hrzlgnm/mdns-browser/pull/249))

### Changed

- *(updater)* Add alternative url due to issues with duckdns ([#239](https://github.com/hrzlgnm/mdns-browser/pull/239))

- Tune renovate settings ([#243](https://github.com/hrzlgnm/mdns-browser/pull/243))

### Dependencies

- *(deps)* Update rust crate thaw_utils to 0.0.6

- *(deps)* Update tauri-apps/tauri-action action to v0.5.14

- *(deps)* Bump dependencies: mdns-sd, leptos, leptos_meta and thaw ([#244](https://github.com/hrzlgnm/mdns-browser/pull/244))

- *(deps)* Sort dependencies to avoid merge conflicts ([#245](https://github.com/hrzlgnm/mdns-browser/pull/245))

- *(deps)* Bump deps of tauri-build and tauri ([#246](https://github.com/hrzlgnm/mdns-browser/pull/246))

## [0.7.13] - 2024-09-09 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.12...mdns-browser-v0.7.13)

### Added

- Remove service types when those are removed ([#230](https://github.com/hrzlgnm/mdns-browser/pull/230))

- Allow for setting log level filter via cmdline `ez clap` ([#231](https://github.com/hrzlgnm/mdns-browser/pull/231))

### Dependencies

- *(deps)* Use crate mdns-sd 0.11.3 ([#232](https://github.com/hrzlgnm/mdns-browser/pull/232))

- *(deps)* Update tauri-apps/tauri-action action to v0.5.13

- *(deps)* Update peter-evans/create-pull-request action to v7 ([#236](https://github.com/hrzlgnm/mdns-browser/pull/236))

- *(deps)* Bump tauri-build, clap and tauri dependencies ([#237](https://github.com/hrzlgnm/mdns-browser/pull/237))

## [0.7.12] - 2024-08-18 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.11...mdns-browser-v0.7.12)

### Added

- Integrate latest changes of dependency mdns-sd ([#226](https://github.com/hrzlgnm/mdns-browser/pull/226))

### Dependencies

- *(deps)* Bump patch version of dependencies ([#225](https://github.com/hrzlgnm/mdns-browser/pull/225))

## [0.7.11] - 2024-08-13 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.10...mdns-browser-v0.7.11)

### Added

- Set attributes autofocus and autocapitalize to service type input ([#223](https://github.com/hrzlgnm/mdns-browser/pull/223))

- Actually use attr as it supposed to be used :see_no_evil:

## [0.7.10] - 2024-08-11 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.9...mdns-browser-v0.7.10)

### Added

- Validate service type while user is typing ([#218](https://github.com/hrzlgnm/mdns-browser/pull/218))

## [0.7.9] - 2024-08-11 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.8...mdns-browser-v0.7.9)

### Added

- Remove annoying popovers ([#216](https://github.com/hrzlgnm/mdns-browser/pull/216))

## [0.7.8] - 2024-08-11 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.7...mdns-browser-v0.7.8)

### Added

- Move location of popover and trigger it on click ([#214](https://github.com/hrzlgnm/mdns-browser/pull/214))

## [0.7.7] - 2024-08-11 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.6...mdns-browser-v0.7.7)

### Added

- Tweak layout ([#212](https://github.com/hrzlgnm/mdns-browser/pull/212))

### Dependencies

- *(deps)* Use mdns-sd crate ([#211](https://github.com/hrzlgnm/mdns-browser/pull/211))

## [0.7.6] - 2024-08-10 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.5...mdns-browser-v0.7.6)

### Added

- Add actual completion of services as one types ([#202](https://github.com/hrzlgnm/mdns-browser/pull/202))

### Changed

- *(docs)* Add acknowledgements

- *(docs)* Fix typo in readme ([#196](https://github.com/hrzlgnm/mdns-browser/pull/196))

### Dependencies

- *(deps)* Use mdns-sd by git rev ([#203](https://github.com/hrzlgnm/mdns-browser/pull/203))

### Maintenance

- *(ci)* Update workflows ([#199](https://github.com/hrzlgnm/mdns-browser/pull/199))

## [0.7.4] - 2024-08-06 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.3...mdns-browser-v0.7.4)

### Fixed

- Use fixed fork of mdns-sd temporarily ([#191](https://github.com/hrzlgnm/mdns-browser/pull/191))

## [0.7.3] - 2024-08-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.2...mdns-browser-v0.7.3)

### Changed

- *(build)* Reduce release binary size ([#189](https://github.com/hrzlgnm/mdns-browser/pull/189))

### Dependencies

- *(deps)* Update tauri-apps/tauri-action action to v0.5.12

## [0.7.2] - 2024-07-30 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.1...mdns-browser-v0.7.2)

### Added

- More pleasant splash screen experience ([#186](https://github.com/hrzlgnm/mdns-browser/pull/186))

## [0.7.1] - 2024-07-29 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.7.0...mdns-browser-v0.7.1)

### Changed

- *(style)* Use a more prettier font in the splash screen

## [0.7.0] - 2024-07-29 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.6.3...mdns-browser-v0.7.0)

### Added

- Add splashscreen ([#181](https://github.com/hrzlgnm/mdns-browser/pull/181))

### Changed

- *(docs)* Add winget instructions ([#177](https://github.com/hrzlgnm/mdns-browser/pull/177))

- *(winget)* Use short form

### Dependencies

- *(deps)* Update tauri-apps/tauri-action action to v0.5.7

- *(deps)* Update tauri-apps/tauri-action action to v0.5.8

- *(deps)* Update tauri-apps/tauri-action action to v0.5.9

- *(deps)* Update rust crate thaw_utils to 0.0.5

- *(deps)* Update tauri-apps/tauri-action action to v0.5.10

- *(deps)* Update tauri-apps/tauri-action action to v0.5.11

### Maintenance

- *(ci)* Add workflow to publish to WinGet ([#178](https://github.com/hrzlgnm/mdns-browser/pull/178))

## [0.6.3] - 2024-06-26 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.6.2...mdns-browser-v0.6.3)

### Changed

- *(perf)* Increase send interval for metrics to 10s ([#157](https://github.com/hrzlgnm/mdns-browser/pull/157))

### Dependencies

- *(deps)* Update ad-m/github-push-action action to v0.8.0

- *(deps)* Update actions/checkout action to v4 ([#152](https://github.com/hrzlgnm/mdns-browser/pull/152))

- *(deps)* Update deps ([#155](https://github.com/hrzlgnm/mdns-browser/pull/155))

- *(deps)* Update rust crate thaw_utils to 0.0.4

- *(deps)* Update tauri-apps/tauri-action action to v0.5.4

- *(deps)* Update tauri-apps/tauri-action action to v0.5.5

- *(deps)* Update taiki-e/cache-cargo-install-action action to v2.0.1

- *(deps)* Update tauri-apps/tauri-action action to v0.5.6

- *(deps)* Humps and bumps ([#163](https://github.com/hrzlgnm/mdns-browser/pull/163))

### Fixed

- *(renovate)* Config ([#165](https://github.com/hrzlgnm/mdns-browser/pull/165))

- Handle txt values properly ([#170](https://github.com/hrzlgnm/mdns-browser/pull/170)) ([#169](https://github.com/hrzlgnm/mdns-browser/pull/169))

### Maintenance

- *(ci)* Add auto bump action ([#150](https://github.com/hrzlgnm/mdns-browser/pull/150))

- *(ci)* Auto bump via pr ([#153](https://github.com/hrzlgnm/mdns-browser/pull/153))

- *(ci)* Set permission flags for auto bump pr workflow

- *(ci)* Fix syntax of auto bump pr action

- *(ci)* Update script action and pass output via env

- *(ci)* Auto bump pr set base branch

- *(ci)* Auto bump as pr attempt to fix

- *(ci)* Skip local branch create and push

- *(ci)* Auto bump pr - skip committing changes

- *(ci)* Cleanup auto bump pr workflow

- *(ci)* Codespell ([#166](https://github.com/hrzlgnm/mdns-browser/pull/166))

- *(ci)* Drop cleanup caches workflow ([#167](https://github.com/hrzlgnm/mdns-browser/pull/167))

## [0.6.2] - 2024-05-14 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.6.1...mdns-browser-v0.6.2)

### Added

- Show removed services visually as dead instead of removing them ([#149](https://github.com/hrzlgnm/mdns-browser/pull/149))

## [0.6.1] - 2024-05-14 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.6.0...mdns-browser-v0.6.1)

### Fixed

- *(ui)* Remove comment as it appears as a random doc element ([#145](https://github.com/hrzlgnm/mdns-browser/pull/145))

## [0.6.0] - 2024-05-14 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.5.3...mdns-browser-v0.6.0)

### Added

- Responsive grid layout automatically adjusting columns depending on width ([#144](https://github.com/hrzlgnm/mdns-browser/pull/144))

## [0.5.3] - 2024-05-14 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.5.2...mdns-browser-v0.5.3)

### Added

- Show timestamp in local time ([#139](https://github.com/hrzlgnm/mdns-browser/pull/139))

### Dependencies

- *(deps)* Update crate mdns-sd to 0.11.1 ([#141](https://github.com/hrzlgnm/mdns-browser/pull/141))

## [0.5.2] - 2024-05-11 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.5.1...mdns-browser-v0.5.2)

### Dependencies

- *(deps)* Update mdns-sd to latest git rev ([#138](https://github.com/hrzlgnm/mdns-browser/pull/138))

## [0.5.1] - 2024-05-11 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.5.0...mdns-browser-v0.5.1)

### Fixed

- Remove existing service instances before adding new ones ([#137](https://github.com/hrzlgnm/mdns-browser/pull/137))

### Maintenance

- *(ci)* Run rustfmt and clippy only once on macos ([#136](https://github.com/hrzlgnm/mdns-browser/pull/136))

## [0.5.0] - 2024-05-11 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.4.1...mdns-browser-v0.5.0)

### Added

- Open end browse rendering as cards ([#134](https://github.com/hrzlgnm/mdns-browser/pull/134))

- Remove resolve workflow ([#135](https://github.com/hrzlgnm/mdns-browser/pull/135))

## [0.4.1] - 2024-05-10 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.4.0...mdns-browser-v0.4.1)

### Fixed

- Deduplicate browsed service types

## [0.4.0] - 2024-05-10 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.3.2...mdns-browser-v0.4.0)

### Added

- Add updated at and ttls to resolved service ([#131](https://github.com/hrzlgnm/mdns-browser/pull/131))

- Browse for service types while running ([#132](https://github.com/hrzlgnm/mdns-browser/pull/132))

## [0.3.2] - 2024-05-09 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.3.1...mdns-browser-v0.3.2)

### Added

- Faster metrics updates ([#126](https://github.com/hrzlgnm/mdns-browser/pull/126))

- Render txt in open end browse mode

### Changed

- *(docs)* Where exe?

- Version bump

### Dependencies

- *(deps)* Update deps

## [0.3.1] - 2024-05-07 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.3.0...mdns-browser-v0.3.1)

### Added

- Add loading suspense and add port to endless browsing output ([#125](https://github.com/hrzlgnm/mdns-browser/pull/125))

## [0.3.0] - 2024-05-07 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.2.10...mdns-browser-v0.3.0)

### Added

- Mdns sd daemon metrics for nerds ([#117](https://github.com/hrzlgnm/mdns-browser/pull/117))

- Endless browsing with basic resolve and remove support ([#121](https://github.com/hrzlgnm/mdns-browser/pull/121))

### Changed

- Bump version to 0.2.11

- *(clippy)* Fix clippy.empty_docs warnings for components ([#116](https://github.com/hrzlgnm/mdns-browser/pull/116))

- Bump version to 0.3.0 ([#123](https://github.com/hrzlgnm/mdns-browser/pull/123))

### Fixed

- Make resolved records unique by full name and host name ([#120](https://github.com/hrzlgnm/mdns-browser/pull/120))

## [0.2.10] - 2024-05-02 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.2.8...mdns-browser-v0.2.10)

### Added

- Overhaul filtering ([#113](https://github.com/hrzlgnm/mdns-browser/pull/113))

### Changed

- *(docs)* Fix and improve documentation regarding building ([#91](https://github.com/hrzlgnm/mdns-browser/pull/91))

- *(cleanup)* Remove some debug log leftovers ([#103](https://github.com/hrzlgnm/mdns-browser/pull/103))

- Bump version to 0.2.10

### Dependencies

- *(deps)* Update rust crate leptos_meta to 0.6.11

- *(deps)* Update rust crate thaw to 0.3.0

- *(deps)* Update rust crate mdns-sd to 0.11.0

- *(deps)* Update taiki-e/cache-cargo-install-action action to v2 ([#96](https://github.com/hrzlgnm/mdns-browser/pull/96))

- *(deps)* Update tauri-app action to v0.5.2 ([#97](https://github.com/hrzlgnm/mdns-browser/pull/97))

- *(deps)* Update rust crate thaw to 0.3.1

- *(deps)* Update tauri-apps/tauri-action action to v0.5.3

- *(deps)* Update rust crate leptos to 0.6.11

- *(deps)* Update rust crate serde-wasm-bindgen to 0.6.5

- *(deps)* Update rust crate serde to 1.0.200

- *(deps)* Update rust-wasm-bindgen monorepo

- *(deps)* Update rust crate serde_json to 1.0.116

- *(deps)* Update tauri monorepo

- *(deps)* Update rust crate thaw to 0.3.1 ([#114](https://github.com/hrzlgnm/mdns-browser/pull/114))

### Maintenance

- *(ci)* Add action to refresh caches

- *(ci)* Add cleanup of caches only used in pull requests

## [0.2.8] - 2024-04-04 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.2.7...mdns-browser-v0.2.8)

### Added

- Sort resolved entries by instance ([#86](https://github.com/hrzlgnm/mdns-browser/pull/86))

## [0.2.7] - 2024-04-02 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.2.6...mdns-browser-v0.2.7)

### Added

- *(deps)* Adopt to changes of if_addrs

### Dependencies

- *(deps)* Update rust crate thaw to 0.2.6

- *(deps)* Update rust crate leptos_meta to 0.6.10

- *(deps)* Update rust crate if-addrs to 0.12.0

### Maintenance

- *(ci)* Run clippy and fmt  checks also in src-tauri ([#81](https://github.com/hrzlgnm/mdns-browser/pull/81))

## [0.2.6] - 2024-03-29 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.2.5...mdns-browser-v0.2.6)

### Added

- Do not filter addresses when no interface is selected ([#80](https://github.com/hrzlgnm/mdns-browser/pull/80))

## [0.2.5] - 2024-03-27 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.2.4...mdns-browser-v0.2.5)

### Changed

- Setup automerging for minor and patch updates

### Dependencies

- *(deps)* Update rust crate network-interface to 1.1.2 ([#70](https://github.com/hrzlgnm/mdns-browser/pull/70))

### Fixed

- *(renovate)* Fix typo in preset extends

- *(crash)* Avoid endless browsing with empty service type ([#77](https://github.com/hrzlgnm/mdns-browser/pull/77))

## [0.2.4] - 2024-03-25 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.2.3...mdns-browser-v0.2.4)

### Fixed

- Speedup resolving ([#69](https://github.com/hrzlgnm/mdns-browser/pull/69))

## [0.2.3] - 2024-03-25 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.2.2...mdns-browser-v0.2.3)

### Changed

- Add clippy and fmt checks to pr builds ([#64](https://github.com/hrzlgnm/mdns-browser/pull/64))

### Dependencies

- *(deps)* Update rust crate thaw to 0.2.5 ([#66](https://github.com/hrzlgnm/mdns-browser/pull/66))

- *(deps)* Update rust crate mdns-sd to 0.10.5 ([#67](https://github.com/hrzlgnm/mdns-browser/pull/67))

### Fixed

- Resolving for services taking longer ([#68](https://github.com/hrzlgnm/mdns-browser/pull/68))

## [0.2.2] - 2024-03-17 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.2.1...mdns-browser-v0.2.2)

### Added

- Allow filtering of resolved records by network interfaces :sparkles: ([#62](https://github.com/hrzlgnm/mdns-browser/pull/62))

## [0.2.1] - 2024-03-16 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.2.0...mdns-browser-v0.2.1)

### Fixed

- :sparkles: show friendly name of the network interface on windows ([#61](https://github.com/hrzlgnm/mdns-browser/pull/61))

## [0.2.0] - 2024-03-16 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.1.12...mdns-browser-v0.2.0)

### Added

- :sparkles: allow selection of network interfaces to browse on ([#60](https://github.com/hrzlgnm/mdns-browser/pull/60))

### Changed

- Leptosfmt the source

## [0.1.12] - 2024-03-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.1.11...mdns-browser-v0.1.12)

### Added

- New custom app icon ([#59](https://github.com/hrzlgnm/mdns-browser/pull/59))

## [0.1.11] - 2024-03-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.1.10...mdns-browser-v0.1.11)

### Added

- Nsis is actually better! ([#58](https://github.com/hrzlgnm/mdns-browser/pull/58))

## [0.1.10] - 2024-03-15 [compare](https://github.com/hrzlgnm/mdns-browser/compare/mdns-browser-v0.1.9...mdns-browser-v0.1.10)

### Added

- Show version in window title :sparkles: ([#57](https://github.com/hrzlgnm/mdns-browser/pull/57))

### Changed

- Disable nsis bundle ([#56](https://github.com/hrzlgnm/mdns-browser/pull/56))

## [0.1.9] - 2024-03-15

### Added

- Sort resolved addresses in backend ([#33](https://github.com/hrzlgnm/mdns-browser/pull/33))

- Automatically add .local. when resolving when missing ([#34](https://github.com/hrzlgnm/mdns-browser/pull/34))

- Show subtype if present ([#35](https://github.com/hrzlgnm/mdns-browser/pull/35))

- Show txt records ([#36](https://github.com/hrzlgnm/mdns-browser/pull/36))

### Changed

- Update description in package

- Updater kung-foo ([#54](https://github.com/hrzlgnm/mdns-browser/pull/54))
