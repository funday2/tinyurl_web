#!/usr/bin/env sh

npm ci --prefer-offline --legacy-peer-deps
npm run build --prod admin
npm run build --prod console
npm run build --prod landing