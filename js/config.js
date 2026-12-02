// Site configuration. The only file to edit when a release, domain or link changes.
// Download links point at GitHub Releases. Until a public release exists, the
// buttons stay disabled (see `releasesLive`).
window.WAS_SITE = {
  siteUrl: "https://was.example.org",           // set to the real domain before launch
  repoUrl: "https://github.com/idiotsamboi/was",
  releasesLive: false,                           // flip to true after the first public release
  releasesUrl: "https://github.com/idiotsamboi/was/releases/latest",
  downloads: {
    // filenames come from .github/workflows/windows.yml and packaging/windows/build.ps1
    windowsInstaller: "https://github.com/idiotsamboi/was/releases/latest/download/Was-Setup.exe",
    windowsPortable: "https://github.com/idiotsamboi/was/releases/latest/download/Was-Portable.exe"
  },
  linuxDocs: null
};
