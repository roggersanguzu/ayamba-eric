import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import ts from 'typescript';
const compiled=ts.transpileModule(readFileSync('src/lib/site-url.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
const output={exports:{}};new Function('exports','module',compiled)(output.exports,output);
const {resolveSiteUrl}=output.exports;
test('local development keeps localhost',()=>assert.equal(resolveSiteUrl({}),'http://localhost:3000'));
test('explicit production domain wins',()=>assert.equal(resolveSiteUrl({NEXT_PUBLIC_SITE_URL:'https://eric.example/',VERCEL:'1',VERCEL_URL:'preview.vercel.app'}),'https://eric.example'));
test('Vercel uses its production alias rather than a preview host',()=>assert.equal(resolveSiteUrl({VERCEL:'1',VERCEL_PROJECT_PRODUCTION_URL:'eric.vercel.app',VERCEL_URL:'preview.vercel.app'}),'https://eric.vercel.app'));
test('Vercel does not publish localhost canonical URLs',()=>assert.equal(resolveSiteUrl({NEXT_PUBLIC_SITE_URL:'http://localhost:3000',VERCEL:'1',VERCEL_URL:'eric-preview.vercel.app'}),'https://eric-preview.vercel.app'));
test('non-web URL schemes are rejected',()=>assert.throws(()=>resolveSiteUrl({NEXT_PUBLIC_SITE_URL:'javascript:bad'}),/HTTP or HTTPS/));

test('Vercel deployment configuration parses as strict JSON',()=>{const config=JSON.parse(readFileSync('vercel.json','utf8'));assert.equal(config.framework,'nextjs');assert.equal(config.buildCommand,'npm run build');});
