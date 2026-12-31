![GitHub Downloads (all assets, all releases)](https://img.shields.io/github/downloads/hrzlgnm/mdns-browser/total)
[![GitHub Downloads (all assets, latest release)](https://img.shields.io/github/downloads/hrzlgnm/mdns-browser/latest/total)](https://github.com/hrzlgnm/mdns-browser/releases/latest)
[![GitHub Release](https://img.shields.io/github/v/release/hrzlgnm/mdns-browser)](https://github.com/hrzlgnm/mdns-browser/releases/latest)
[![GitHub Release Date](https://img.shields.io/github/release-date/hrzlgnm/mdns-browser)](https://github.com/hrzlgnm/mdns-browser/releases/latest)
[![WinGet Package Version](https://img.shields.io/winget/v/hrzlgnm.mdns-browser)](https://winstall.app/apps/hrzlgnm.mdns-browser)
[![AUR Version](https://img.shields.io/aur/version/mdns-browser-bin)](https://aur.archlinux.org/packages/mdns-browser-bin)
[![FlatPark Version](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fflatpark%2Fflatpark%2Fmain%2Fregistry%2Fio.github.hrzlgnm.mdns-browser%2Fio.github.hrzlgnm.mdns-browser.yml&search=download%2Fv%3F%28%3F%3Cversion%3E%5B0-9.%5D%2B%29%2F&replace=%24%3Cversion%3E&label=FlatPark&color=blue)](https://flatpark.org/apps/io.github.hrzlgnm.mdns-browser)
[![mdns-browser](https://snapcraft.io/mdns-browser/badge.svg)](https://snapcraft.io/mdns-browser)
[![License: MIT](https://img.shields.io/github/license/hrzlgnm/mdns-browser)](https://github.com/hrzlgnm/mdns-browser/blob/main/LICENSE)
[![Build Status](https://img.shields.io/github/actions/workflow/status/hrzlgnm/mdns-browser/ci.yml)](https://github.com/hrzlgnm/mdns-browser/actions)
[![Test Coverage](https://codecov.io/gh/hrzlgnm/mdns-browser/branch/main/graph/badge.svg)](https://codecov.io/gh/hrzlgnm/mdns-browser)

# mDNS-Browser

This application allows you to browse services using mDNS. Built with a Rust/Tauri backend and a SvelteKit frontend; the frontend was migrated from Leptos to SvelteKit in [v2.0.0](https://github.com/hrzlgnm/mdns-browser/releases/tag/v2.0.0). For a force-directed graph visualizer of the same services, check out [zux](https://github.com/hrzlgnm/zux). For an alternative running in a terminal, check out [mDNS-TUI-Browser](https://github.com/hrzlgnm/mdns-tui-browser)

Screenshots from [v0.11.28](https://github.com/hrzlgnm/mdns-browser/releases/tag/mdns-browser-v0.11.28)

### Startup

![intro](./docs/assets/screenshots/intro.png)

### Browsing for \_ssh.\_tcp

![browsing-ssh](./docs/assets/screenshots/browsing-_ssh._tcp.png)

### Details of a resolved service having many IPs

![ssh-details](./docs/assets/screenshots/_ssh._tcp.details.png)

### Details of a resolved service having a subtype and TXT records

![amzn-details](./docs/assets/screenshots/_amzn-wplay._tcp-details.png)

### Checking for updates on Windows

![check-update](./docs/assets/screenshots/check-update.png)

### Response if no update is available

![no-update](./docs/assets/screenshots/no-update.png)

<!--toc:start-->

- [mDNS-Browser Overview](#mdns-browser)
    - [How to Build](#building)
    - [Command line options](#command-line-options)
    - [Where to find the executables?](#where-to-find-the-executables)
        - [GitHub Release](#github-releases)
        - [Winget Installation](#winget-installation)
        - [Arch Linux (AUR)](#arch-linux-aur)
        - [Homebrew (macOS)](#homebrew-macos)
        - [Flatpak (FlatPark)](#flatpak-flatpark)
        - [Snap Store](#snap-store)
    - [Auditable binaries](#auditable-binaries)
    - [Attested build artifacts](#attested-build-artifacts)
    - [Immutable releases](#immutable-releases)
    - [Privacy](#privacy)
    - [Acknowledgments](#acknowledgments)

<!--toc:end-->

## Building

For instructions on building the application, checkout the document [BUILDING](BUILDING.md).

## Command line options

```console
Usage: mdns-browser [OPTIONS]

Options:
  -l, --log-level <LOG_LEVEL>       [default: info] [possible values: trace, debug, info, warn, error]
  -D, --enable-devtools             Enable devtools at startup
  -f, --log-to-file                 Enable logging to file
  -d, --disable-dmabuf-renderer     Disable dmabuf renderer (Linux only), useful when having rendering issues
  -e, --disable-nv-explicit-sync    Disable NVIDIA explicit sync (Linux only)
  -n, --no-nvidia-workaround        Disable all NVIDIA workarounds entirely (Linux only)
  -v, --nvidia-workaround-verbose   Print diagnostic notes when applying an NVIDIA workaround (Linux only)
  -h, --help                        Print help
  -V, --version                     Print version

```

### log-to-file

If enabled, a log file will be created in a platform-specific location:

- Windows: `%LOCALAPPDATA%\com.github.hrzlgnm.mdns-browser\logs`
- Linux: `$XDG_DATA_HOME/com.github.hrzlgnm.mdns-browser/logs` or `$HOME/.local/share/com.github.hrzlgnm.mdns-browser/logs`
- macOS: `~/Library/Logs/com.github.hrzlgnm.mdns-browser`

The log file will be named `mdns-browser.log` and will contain log messages with a log-level having at least a level specified by the `log-level` option.

When the log file reaches 2 MiB, it is renamed to include the date and a new one is started. The three most recent older files are kept.

### enable-devtools

If enabled, the devtools will be open at startup

This option has been added with release [v0.19.0](https://github.com/hrzlgnm/mdns-browser/releases/tag/mdns-browser-v0.19.0)

### disable-dmabuf-renderer (Linux only)

This option disables the dmabuf renderer, which is used to improve performance on Linux.
If you experience rendering issues, you can try disabling this option to see if it resolves the problem.

This option has been added with release [v0.12.0](https://github.com/hrzlgnm/mdns-browser/releases/tag/mdns-browser-v0.12.0)

### disable-nv-explicit-sync (Linux only)

This option disables NVIDIA explicit sync, useful for testing or debugging rendering issues on non-NVIDIA systems.
This option has been added with release [v1.8.0](https://github.com/hrzlgnm/mdns-browser/releases/tag/mdns-browser-v1.8.0)

### no-nvidia-workaround (Linux only)

This option disables all NVIDIA workarounds entirely, including automatic detection.
Useful for testing whether rendering issues are caused by the workarounds or to completely disable them.

This option takes precedence over both `--disable-dmabuf-renderer` and `--disable-nv-explicit-sync`.

### nvidia-workaround-verbose (Linux only)

This option prints diagnostic notes to stderr when a NVIDIA workaround is applied, so you can confirm which workarounds are active.
It only affects diagnostic output and does not change any behavior.

This option has been added with release [v1.18.0](https://github.com/hrzlgnm/mdns-browser/releases/tag/v1.18.0)

The shared [`webkit2gtk-nvidia-quirk`](https://docs.rs/webkit2gtk-nvidia-quirk) crate (also used by other
applications such as zux) provides additional tracing through the `WEBKIT2GTK_NVIDIA_QUIRK_VERBOSE`
environment variable. Set it to `debug` (or `trace`/`verbose`/`2`) to print a full detection summary —
session type, whether the primary GPU and NVIDIA driver are in use, the detected compositor, the
supplied WebKitGTK version, and the chosen workaround — in addition to the per-workaround note above. This crate is Linux-only, so the
environment variable has no effect on other platforms. See the crate's
[documentation](https://docs.rs/webkit2gtk-nvidia-quirk) for the full list of accepted values.

## Where to find the executables?

### GitHub Releases

You can download the latest version of the application from the [GitHub Release page](https://github.com/hrzlgnm/mdns-browser/releases/latest)

### Winget installation

To install via Winget, run the following command:

```console
winget install mdns-browser
```

### Arch Linux (AUR)

To install on Arch Linux using the AUR, you can use an AUR helper like yay or paru:

With `yay`:

```console
yay -S mdns-browser
```

Alternatively using the -bin package:

```console
yay -S mdns-browser-bin
```

With `paru`:

```console
paru -S mdns-browser
```

Alternatively using the -bin package:

```console
paru -S mdns-browser-bin
```

### Homebrew (macOS)

To install on macOS using Homebrew, you can use the custom tap:

```console
brew install --cask hrzlgnm/tap/mdns-browser
```

Or add the tap first:

```console
brew tap hrzlgnm/tap
brew install --cask mdns-browser
```

### Flatpak (FlatPark)

To install on Linux via Flatpak, use the community-maintained [FlatPark](https://flatpark.org/) repository:

```console
flatpak remote-add --if-not-exists flatpark https://dl.flatpark.org/flatpark.flatpakrepo
flatpak install flatpark io.github.hrzlgnm.mdns-browser
```

The package page is available at <https://flatpark.org/apps/io.github.hrzlgnm.mdns-browser>.

### Snap Store

To install on Linux via Snap, run the following command:

```console
sudo snap install mdns-browser
```

The package page is available at <https://snapcraft.io/mdns-browser>.

## Auditable binaries

The binaries built for desktop targets are now all built in auditable mode using [cargo-auditable](https://github.com/rust-secure-code/cargo-auditable?tab=readme-ov-file#cargo-auditable).
For information on how to audit the binaries, see [Usage](https://github.com/rust-secure-code/cargo-auditable?tab=readme-ov-file#usage)

Since release v0.8.x

## Attested build artifacts

The build artifacts are now attested. Attestations information about the binaries is available [here](https://github.com/hrzlgnm/mdns-browser/attestations). For more information and details on how to verify those, see [Verifying artifact attestations with the GitHub CLI](https://docs.github.com/en/actions/security-for-github-actions/using-artifact-attestations/using-artifact-attestations-to-establish-provenance-for-builds#verifying-artifact-attestations-with-the-github-cli)

Since release v0.8.x

## Immutable releases

The GitHub releases are now immutable: a release is first created as a draft, all its assets (binaries, checksums, attestations) are uploaded while it is still a draft, and it is only published once everything is in place. This ensures that a published release is always complete and cannot be altered afterward.

This process has been used since release v1.13.0.

## Privacy

For a privacy statement checkout the document [PRIVACY](PRIVACY.md).

## Acknowledgments

This app uses the fantastic [mdns-sd library](https://github.com/keepsimple1/mdns-sd) to handle all mDNS functionality. If you find this app helpful, consider giving the library a star on GitHub!

This app uses the [Inter font](https://github.com/rsms/inter) by The Inter Project Authors, licensed under the [SIL Open Font License 1.1](https://scripts.sil.org/OFL) (see `LICENSES/Inter-OFL.txt`).
