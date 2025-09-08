const { src, dest, series, parallel, watch } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const del = require('del');

const paths = {
  scss: 'src/scss/**/*.scss',
  html: 'src/*.html',
  images: 'src/images/**/*',
  js: 'src/js/**/*.js',
  json: 'src/*.json',
  dist: 'dist'
};

function clean() {
  return del([paths.dist]);
}

function styles() {
  return src(paths.scss)
    .pipe(sass().on('error', sass.logError))
    .pipe(dest(paths.dist + '/css'));
}

function html() {
  return src(paths.html)
    .pipe(dest(paths.dist));
}

function images() {
  return src(paths.images, { encoding: false }) // ensure binary safe copy
    .pipe(dest(paths.dist + '/images'));
}

function scripts() {
  return src(paths.js)
    .pipe(dest(paths.dist + '/js'));
}

function copyJson() {
  return src(paths.json)
    .pipe(dest(paths.dist));
}

function dev() {
  watch(paths.scss, styles);
  watch(paths.html, html);
  watch(paths.images, images);
  watch(paths.js, scripts);
  watch(paths.json, copyJson);
}

const build = series(clean, parallel(styles, html, images, scripts, copyJson));

exports.clean = clean;
exports.build = build;
exports.dev = dev;
exports.default = build;
