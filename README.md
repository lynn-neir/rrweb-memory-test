# this project demonstrates a memory leak when using rrweb and a fix using a patched version of rrweb.

system: Chrome Version 141.0.7390.55 (arm64) on MacOS Sequoia 15.6.1

repo leak:
- npm install
- npm run dev
- open browser to http://localhost:5173
- hit the count button say 100 times
- notice the JS memory goes up and will keep increasing unbounded, even after a GC.

to fix the leak:
- in package.json replace dep "rrweb" with "file:../rrweb/packages/rrweb"
- where rrweb is a replaced by local package from this repo: https://github.com/lynn-neir/rrweb 
- build the rrweb package.
- this patched version of rrweb adds iframe cleanup when calling "stop" function returned by "record" is called.
- if you remove calling the "stop" then the leak will return.
