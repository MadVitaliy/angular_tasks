const fileinclude = require('gulp-file-include');

let project_folder="dist";
let source_folder="#src";

let path={
    build:{
        html: project_folder+"/",
        less: project_folder+"/less/",
        css: project_folder+ "/css/",
        js: project_folder+ "/js/",
        ts: project_folder+ "/ts/",
        imgvar: project_folder+ "/img/",
    },
    src:{
        html: [source_folder+"/*.html", "!" + source_folder+"/_*.html"],
        less: source_folder+"/less/**/*.less",
        //css: source_folder+ "/css/style.css",
        css: [
            source_folder+ "/css/bootstrap.css",
            source_folder+ "/css/jquery.fancybox.css",
            source_folder+ "/css/all.css",
            source_folder+ "/css/bootstrap-icons.css",
            source_folder+ "/css/style.css"
        ],
        js: [
            source_folder+ "/js/jquery-3.5.1.slim.min.js",
            source_folder+ "/js/popper.min.js",
            source_folder+ "/js/bootstrap.js"
        ],
        ts: source_folder+ "/ts/",
        imgvar: source_folder+ "/img/**/*.{jpg,png,svg,gif,ico,webp}",
        imgcomp: source_folder+ "/imgcomp/",
    },

    watch:{
        html: source_folder+"/**/*.html",
        less: source_folder+"/less/**/*.less",
        css: source_folder+ "/css/**/*.css",
        js: source_folder+ "/js/scripts.js",
        ts: source_folder+ "/ts/**/*.ts",
        imgvar: source_folder+ "/img/**/*.{jpg,png,svg,gif,ico,webp}",
    },

    clean: "./" + project_folder + "/"
}


let{src, dest} = require('gulp'),
    gulp = require('gulp'),
    browsersync = require("browser-sync").create(),
    fileinclud = require("gulp-file-include"),
    del = require("del"),
    sourcemaps = require("gulp-sourcemaps"),
    less = require("gulp-less"),
    cleanCss = require("gulp-clean-css"),
    group_media = require("gulp-group-css-media-queries"),
    rename = require("gulp-rename"),
    uglify = require("gulp-uglify-es").default,
    concat =  require("gulp-concat"),
    gjshint =  require("gulp-jshint"),
    imagemin =  require("gulp-imagemin");

    
function browserSync(params) {
    browsersync.init({
        server:{
            baseDir:"./" + project_folder + "/"
        },
        port:3000,
        notify:true
    })    
}

function html() {
    return src(path.src.html)
    .pipe(fileinclud())
    .pipe(dest(path.build.html))
    .pipe(browsersync.stream());
}

function lessFun() {
    return src(path.src.less)
        .pipe(sourcemaps.init())
        .pipe(less())
        
        .pipe(sourcemaps.write("./"))
        
        .pipe(dest(path.build.css))
        .pipe(browsersync.stream());
}

function css() {
    return src(path.src.css)
        .pipe(concat('style.css'))
        .pipe(dest(path.build.css))
        .pipe(rename({
            extname: ".min.css"
        }))
        .pipe(dest(path.build.css))
        .pipe(browsersync.stream());
}

// function css() {
//     return src(path.src.css)
//         .pipe(concat('style.css'))
//         .pipe(group_media())
//         .pipe(dest(path.build.css))
//         // .pipe(cleanCss({
//         //     inline: ['none']
//         //   }))
//         .pipe(rename({
//             extname: ".min.css"
//         }))
//         .pipe(dest(path.build.css))
//         .pipe(browsersync.stream());
// }

function js() {
    return src(path.src.js)
        .pipe(concat('script.js'))
        .pipe(dest(path.build.js))
        .pipe(
            uglify()
        )
        .pipe(
            rename({
                extname: ".min.js"
            })
        )
        .pipe(dest(path.build.js))
        .pipe(browsersync.stream());
}

function imagesComp() {
    return src(path.src.imgvar)
    .pipe(imagemin([
        imagemin.gifsicle({interlaced: true}),
        imagemin.mozjpeg({quality: 75, progressive: true}),
        imagemin.optipng({optimizationLevel: 5}),
        imagemin.svgo({
            plugins: [
                {removeViewBox: true},
                {cleanupIDs: false}
            ]
        })
    ]))
    .pipe(dest(path.src.imgcomp));
}

function imageFun() {
    return src(path.src.imgcomp + "**/*.{jpg,png,svg,gif,ico,webp}")
    .pipe(dest(path.build.imgvar))
    .pipe(browsersync.stream());
}

function watchFiles(params) {
    gulp.watch([path.watch.html], html);
    gulp.watch([path.watch.css], css);
    gulp.watch([path.watch.less], lessFun);
    gulp.watch([path.watch.js], js);
}

function clear(params) {
    return del(path.clean);
}


let build = gulp.series(clear,gulp.parallel(lessFun,css,js,html,imageFun));
let watch = gulp.parallel(build, watchFiles, browserSync);

exports.imagesComp = imagesComp;
exports.imageFun = imageFun;
exports.lessFun = lessFun;
exports.css = css;
exports.js = js;
exports.html = html;
exports.build = build;
exports.watch = watch;
exports.default = watch;


//to compress  images
gulp.task('imgc', imagesComp);

//to chech js files gulp lint
gulp.task('lint', function() {
    return src(path.src.js)
    .pipe(gjshint())
    .pipe(gjshint.reporter('jshint-stylish'))
  });