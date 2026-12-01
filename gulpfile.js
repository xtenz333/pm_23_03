const gulp = require('gulp');
const fs = require('fs');
const path = require('path');
const fileinclude = require('gulp-file-include');
const sass = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin');
const browserSync = require('browser-sync').create();

function html() {
    return gulp.src('src/index.html')
        .pipe(fileinclude({
            prefix: '@@',
            basepath: '@file'
        }))
        .pipe(gulp.dest('dist'))
        .pipe(browserSync.stream());
}

function styles() {
    return gulp.src('src/scss/main.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(cleanCSS())
        .pipe(concat('index.min.css'))
        .pipe(gulp.dest('dist/css'))
        .pipe(browserSync.stream());
}

function scripts() {
    return gulp.src('src/js/**/*.js')
        .pipe(concat('main.min.js'))
        .pipe(uglify())
        .pipe(gulp.dest('dist/js'))
        .pipe(browserSync.stream());
}

function images() {
    return gulp.src('src/imgs/**/*', {encoding: false})
        .pipe(imagemin())
        .pipe(gulp.dest('dist/imgs'));
}
function cleanStyles() {
    return fs.promises.rm(path.join(__dirname, 'dist', 'css'), {
        recursive: true,
        force: true
    });
}

function serve() {
    browserSync.init({
        server: {
            baseDir: './dist'
        }
    });

    gulp.watch('src/**/*.html', html);
    gulp.watch('src/scss/**/*.scss', styles);
    gulp.watch('src/js/**/*.js', scripts);
    gulp.watch('src/imgs/**/*', images);
}

const build = gulp.series(
    cleanStyles,
    gulp.parallel(html, styles, scripts, images)
);

exports.build = build;
exports.default = gulp.series(build, serve);