import React from 'react'
import {renderToString} from 'react-dom/server'
import fs from 'node:fs'
import App from './App'
const url=import.meta.env.VITE_SITE_URL
if(new URL(url).origin!==url) throw Error('Set VITE_SITE_URL to your domain without a trailing slash')
const html=fs.readFileSync('dist/index.html','utf8')
fs.writeFileSync('dist/index.html',html.replace('<div id="root"></div>',()=>'<div id="root">'+renderToString(<App/>)+'</div>'))
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+url+'/sitemap.xml\n')
const images=Array.from({length:17},(_,i)=>'<image:image><image:loc>'+url+'/'+i+'.webp</image:loc></image:image>').join('\n')
fs.writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"><url><loc>'+url+'/</loc>'+images+'</url></urlset>')
