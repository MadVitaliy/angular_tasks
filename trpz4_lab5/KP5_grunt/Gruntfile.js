
module.exports = function (grunt) {
    grunt.initConfig( {
        pkg: grunt.file.readJSON('package.json'),
        jshint: {
            options: {
                curly: true,
                eqeqeq: true,
                immed: true,
                latedef: true,
                newcap: true,
                noarg: true,
                globals: {
                    jQuery: true,
                    $:true,
                    console: true
                }
            },
            src: ['#src/ts/script.js']
        },
        include_file: {
            default_options: {
                cwd: '#src/',
                src: ['index.html'],
                dest: 'dist/'
            }
        },
        less: {
            first: {
                options: {
                    sourceMap: true
                },
                src: './#src/less/less.style1.less',
                dest: './dist/css/less.style1.css',
            },
            second: {
                options: {
                    sourceMap: true
                },
                src: './#src/less/less.style2.less',
                dest: './dist/css/less.style2.css',
            },
        },
        concat: {
            
            css: {
                nonull: true,
                separator: ';\n',
                src: ['#src/css/*.css'],
                dest: 'dist/css/style.css',
            },
            js: {
                nonull: true,
                separator: ';\n',
                src: ['#src/js/jquery-3.5.1.slim.min.js','#src/js/popper.min.js','#src/js/bootstrap.js'],
                dest: 'dist/js/script.js',
            },
        },
        uglify: {
            js: {
                nonull: true,
                separator: ';\n',
                src: ['dist/js/script.js'],
                dest: 'dist/js/script.min.js',
            },
        },
        cssmin: {
            target: {
                files: {
                  'dist/css/style.min.css': ['dist/css/style.css']
                }
            }
        },
        imagemin: {
            // static: {
            //     // options: {
            //     //     optimizationLevel: 3,
            //     //     svgoPlugins: [{removeViewBox: false}],
            //     //     //use: [mozjpeg()] // Example plugin usage
            //     // },
            //     files: {
            //         expand: true,
            //         cwd: './#src/img',
            //         src: ['*.jpg'],
            //         dest: 'dist/img/',
            //         ext: '.jpg',
            //     }
            // },

            dynamic: {
                files: [{
                  cwd: './#src/img/',
                  expand: true,
                  src: ['**/*.{png,jpg}'],
                  dest: 'dist/img/'
                }]
              }
        },
        watch: {
            //livereload: true,
            less: {
                files: './#src/less/**/*.less',
                tasks: ['less:first','less:second'],
                options: {
                  debounceDelay: 1000,
                  livereload: true,
                },
            },
            css: {
                files: './#src/css/**/*.css',
                tasks: ['concat:css','cssmin'],
                options: {
                  debounceDelay: 1000,
                  livereload: true,
                },
            },
            js: {
                files: './#src/js/**/*.js',
                tasks: ['concat:js','uglify:js'],
                options: {
                  debounceDelay: 1000,
                  livereload: true,
                },
            },
        }
    });

    grunt.loadNpmTasks('grunt-contrib-jshint');
    grunt.loadNpmTasks('grunt-include-file');
    grunt.loadNpmTasks('grunt-contrib-watch');
    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-concat');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-cssmin');
    grunt.loadNpmTasks('grunt-contrib-imagemin');

    
    grunt.registerTask('checkjs', ['jshint']);
    grunt.registerTask('lessFun', ['less:first','less:second']);
    grunt.registerTask('incl', ['include_file']);

    grunt.registerTask('concss', ['concat:css',]);
    grunt.registerTask('conjs', ['concat:js']);
    grunt.registerTask('conall', ['concat']);

    grunt.registerTask('ugjs', ['uglify:js']);
    grunt.registerTask('mincss', ['cssmin']);

    grunt.registerTask('immin', ['imagemin']);
    

    grunt.registerTask('default', ['include_file','less','concat','uglify','cssmin','watch']);

}

// let project_folder="dist";
// let source_folder="#src";

// let path={
//     build:{
//         html: project_folder+"/",
//         less: project_folder+"/less/",
//         css: project_folder+ "/css/",
//         js: project_folder+ "/js/",
//         ts: project_folder+ "/ts/",
//         imgvar: project_folder+ "/img/",
//     },
//     src:{
//         html: [source_folder+"/*.html", "!" + source_folder+"/_*.html"],
//         less: source_folder+"/less/**/*.less",
//         //css: source_folder+ "/css/style.css",
//         css: [
//             source_folder+ "/css/bootstrap.css",
//             source_folder+ "/css/jquery.fancybox.css",
//             source_folder+ "/css/all.css",
//             source_folder+ "/css/bootstrap-icons.css",
//             source_folder+ "/css/style.css"
//         ],
//         js: [
//             source_folder+ "/js/jquery-3.5.1.slim.min.js",
//             source_folder+ "/js/popper.min.js",
//             source_folder+ "/js/bootstrap.js"
//         ],
//         ts: source_folder+ "/ts/",
//         imgvar: source_folder+ "/img/**/*.{jpg,png,svg,gif,ico,webp}",
//         imgcomp: source_folder+ "/imgcomp/",
//     },

//     watch:{
//         html: source_folder+"/**/*.html",
//         less: source_folder+"/less/**/*.less",
//         css: source_folder+ "/css/**/*.css",
//         js: source_folder+ "/js/scripts.js",
//         ts: source_folder+ "/ts/**/*.ts",
//         imgvar: source_folder+ "/img/**/*.{jpg,png,svg,gif,ico,webp}",
//     },

//     clean: "./" + project_folder + "/"
// }


