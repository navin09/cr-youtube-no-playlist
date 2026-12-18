archive := dist/cx-youtube-no-playlist-$(shell date +%Y%m%d).zip

.PHONY: help check build pack verify clean

help:
	@echo 'make check    Check JavaScript and validate manifest and locale JSON'
	@echo 'make build    Run checks and create the dated ZIP (alias: make pack)'
	@echo 'make verify   Test the integrity of today’s ZIP without rebuilding'
	@echo 'make clean    Remove today’s ZIP only'

check:
	node --check background.js
	@set -e; for file in manifest.json _locales/*/messages.json; do \
		echo "Checking $$file"; \
		node -e 'JSON.parse(require("node:fs").readFileSync(0, "utf8"))' < "$$file"; \
	done

build: check
	mkdir -p dist
	bash pack.sh

pack: build

verify:
	unzip -t "$(archive)"

clean:
	rm -f "$(archive)"
