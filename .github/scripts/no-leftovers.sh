#!/bin/sh
# Fails on a TODO or FIXME comment without an issue number. Unused files and exports are refused by knip.
set -eu
cd "$(dirname "$0")/../.."

# Only a comment that starts with an uppercase TODO or FIXME. A type named Todo and a status called
# 'TODO' are code.
todos() { # MARKERS FILE...
    markers=$1
    shift
    git grep -nIE "((^|[[:space:]{;])($markers)|^[[:space:]]*\*)[[:space:]]*(TODO|FIXME)([^[:alnum:]_]|\$)" -- "$@" |
        grep -vE '(TODO|FIXME)[[:space:]:]*\(?[[:alnum:]_./-]*#[0-9]+|/issues/[0-9]+' || true
}
found=$(
    todos '//|/\*|<!--' '*.ts' '*.tsx' '*.js' '*.mjs' '*.astro' '*.css' '*.html'
    todos '#' '*.sh' '*.yml' '*.yaml' ':!.github/scripts/no-leftovers.sh'
)
[ -z "$found" ] && exit 0
printf 'A TODO needs an issue number, like TODO(#12). Do it now, file an issue, or delete it:\n%s\n' "$found" >&2
exit 1
