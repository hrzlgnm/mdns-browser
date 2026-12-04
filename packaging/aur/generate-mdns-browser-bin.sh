#!/usr/bin/env bash
# Copyright 2024-2025 hrzlgnm
# SPDX-License-Identifier: MIT

version=$1
sha256sum=$2
sha256sum_exe=$3
tag=$4

if [[ -z "$version" || -z "$sha256sum" || -z "$sha256sum_exe" || -z "$tag" ]]; then
    echo "Usage: $0 <version> <sha256sum> <sha256sum_exe> <tag>" >&2
    exit 1
fi

sha256sum="${sha256sum#sha256:}"
sha256sum_exe="${sha256sum_exe#sha256:}"

cat <<EOF
# Maintainer: Valentin Batz <valentin.batz+archlinux@posteo.de>
pkgname=mdns-browser-bin
pkgver=$version
pkgrel=1
pkgdesc="A cross platform mDNS browsing app written in Rust using tauri and svelte "
arch=('x86_64')
url="https://github.com/hrzlgnm/mdns-browser"
license=('MIT' 'OFL-1.1')
depends=('cairo' 'desktop-file-utils' 'gdk-pixbuf2' 'glib2' 'gtk3' 'hicolor-icon-theme' 'libsoup3' 'pango' 'webkit2gtk-4.1')
options=('!strip' '!emptydirs')
conflicts=('mdns-browser')
source_x86_64=("https://github.com/hrzlgnm/mdns-browser/releases/download/$tag/mdns-browser_\${pkgver}_amd64.deb" "https://github.com/hrzlgnm/mdns-browser/releases/download/$tag/mdns-browser_\${pkgver}_amd64.deb.asc" "https://github.com/hrzlgnm/mdns-browser/releases/download/$tag/mdns-browser_linux_x64" "https://github.com/hrzlgnm/mdns-browser/releases/download/$tag/mdns-browser_linux_x64.asc")
sha256sums_x86_64=('$sha256sum' 'SKIP' '$sha256sum_exe' 'SKIP')
validpgpkeys=('030E86C19549819CB9BA36B8A97DB931AA7EFF13')
package() {
    # The .deb contains the icons, .desktop file and other files installed to shared.
    tar -xz -f data.tar.gz -C "\${pkgdir}"
    # The .deb contains a binary that has auto updates enabled for the .deb.
    # We install a unbundled version of the binary to have auto updates disabled.
    install -Dm755 mdns-browser_linux_x64 "\${pkgdir}/usr/bin/mdns-browser"
}
EOF
