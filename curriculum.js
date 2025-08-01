// بيانات المناهج لكل الصفوف
const curriculumData = {
    // الصف الرابع الابتدائي
    'primary-4': {
        title: "الصف الرابع الابتدائي",
        previousLessons: [
            {
                title: "حصه الجبر - أساسيات المعادلات",
                videoUrl: "https://www.youtube.com/embed/Pfoh2BhwPEc",
                description: "شرح أساسيات المعادلات الجبرية البسيطة للصف الرابع الابتدائي"
            },
            {
                title: "حصه الهندسة - الأشكال الرباعية",
                videoUrl: "https://www.youtube.com/embed/VIDEO_ID_2_PRIMARY_4",
                description: "تعريف الأشكال الرباعية وخصائصها الأساسية"
            }
        ],
        nextLesson: {
            title: "حصه الجبر - حل المعادلات البسيطة",
            zoomLink: "https://zoom.us/j/ZOOM_ID_PRIMARY_4",
            time: "من 2:00 إلى 4:30 مساءً يوم الأحد",
            instructions: [
                "إحضار كراسة التمارين",
                "مراجعة الدرس السابق",
                "إحضار الأدوات الهندسية"
            ]
        },
        homework: {
            title: "واجب الجبر - المعادلات البسيطة",
            formLink: "https://forms.gle/FORM_ID_PRIMARY_4",
            deadline: "قبل يوم الأحد القادم"
        }
    },
    
    // الصف الخامس الابتدائي
    'primary-5': {
        title: "الصف الخامس الابتدائي",
        previousLessons: [
            {
                title: "حصه الكسور - العمليات الأساسية",
                videoUrl: "https://www.youtube.com/embed/VIDEO_ID_1_PRIMARY_5",
                description: "شرح عمليات الجمع والطرح للكسور العادية"
            }
        ],
        nextLesson: {
            title: "حصه الكسور - الضرب والقسمة",
            zoomLink: "https://zoom.us/j/ZOOM_ID_PRIMARY_5",
            time: "من 4:00 إلى 6:00 مساءً يوم الإثنين"
        },
        homework: {
            title: "واجب الكسور - العمليات الأساسية",
            formLink: "https://forms.gle/FORM_ID_PRIMARY_5"
        }
    },
    
    // الصف السادس الابتدائي
    'primary-6': {
        title: "الصف السادس الابتدائي",
        previousLessons: [
            {
                title: "حصه النسب والتناسب",
                videoUrl: "https://www.youtube.com/embed/VIDEO_ID_1_PRIMARY_6",
                description: "شرح أساسيات النسب والتناسب"
            }
        ],
        nextLesson: {
            title: "حصه الهندسة - المساحات",
            zoomLink: "https://zoom.us/j/ZOOM_ID_PRIMARY_6",
            time: "من 3:00 إلى 5:00 مساءً يوم الثلاثاء"
        },
        homework: {
            title: "واجب النسب والتناسب",
            formLink: "https://forms.gle/FORM_ID_PRIMARY_6"
        }
    },
    
    // الصف الأول الإعدادي
    'prep-1': {
        title: "الصف الأول الإعدادي",
        previousLessons: [
            {
                title: "حصه الجبر - المعادلات الخطية",
                videoUrl: "https://www.youtube.com/embed/VIDEO_ID_1_PREP_1",
                description: "شرح حل المعادلات الخطية بمتغير واحد"
            }
        ],
        nextLesson: {
            title: "حصه الجبر - نظم المعادلات",
            zoomLink: "https://zoom.us/j/ZOOM_ID_PREP_1",
            time: "من 5:00 إلى 7:00 مساءً يوم الأربعاء"
        },
        homework: {
            title: "واجب المعادلات الخطية",
            formLink: "https://forms.gle/FORM_ID_PREP_1"
        }
    },
    
    // الصف الثاني الإعدادي
    'prep-2': {
        title: "الصف الثاني الإعدادي",
        previousLessons: [
            {
                title: "حصه الهندسة - المثلثات",
                videoUrl: "https://www.youtube.com/embed/VIDEO_ID_1_PREP_2",
                description: "خصائص المثلثات وأنواعها"
            }
        ],
        nextLesson: {
            title: "حصه الهندسة - نظرية فيثاغورث",
            zoomLink: "https://zoom.us/j/ZOOM_ID_PREP_2",
            time: "من 4:00 إلى 6:00 مساءً يوم الخميس"
        },
        homework: {
            title: "واجب المثلثات",
            formLink: "https://forms.gle/FORM_ID_PREP_2"
        }
    },
    
    // الصف الثالث الإعدادي
    'prep-3': {
        title: "الصف الثالث الإعدادي",
        previousLessons: [
            {
                title: "حصه الجبر - المعادلات التربيعية",
                videoUrl: "https://www.youtube.com/embed/VIDEO_ID_1_PREP_3",
                description: "مقدمة في المعادلات التربيعية"
            }
        ],
        nextLesson: {
            title: "حصه الجبر - حل المعادلات التربيعية",
            zoomLink: "https://zoom.us/j/ZOOM_ID_PREP_3",
            time: "من 3:00 إلى 5:00 مساءً يوم السبت"
        },
        homework: {
            title: "واجب المعادلات التربيعية",
            formLink: "https://forms.gle/FORM_ID_PREP_3"
        }
    },
    
    // الصف الأول الثانوي
    'secondary-1': {
        title: "الصف الأول الثانوي",
        previousLessons: [
            {
                title: "حصه الجبر - المتتاليات",
                videoUrl: "https://www.youtube.com/embed/VIDEO_ID_1_SECONDARY_1",
                description: "شرح المتتاليات الحسابية والهندسية"
            }
        ],
        nextLesson: {
            title: "حصه الجبر - المتسلسلات",
            zoomLink: "https://zoom.us/j/ZOOM_ID_SECONDARY_1",
            time: "من 5:00 إلى 7:00 مساءً يوم الأحد"
        },
        homework: {
            title: "واجب المتتاليات",
            formLink: "https://forms.gle/FORM_ID_SECONDARY_1"
        }
    },
    
    // الصف الثاني الثانوي
    'secondary-2': {
        title: "الصف الثاني الثانوي",
        previousLessons: [
            {
                title: "حصه التفاضل - النهايات",
                videoUrl: "https://www.youtube.com/embed/VIDEO_ID_1_SECONDARY_2",
                description: "مقدمة في النهايات والاتصال"
            }
        ],
        nextLesson: {
            title: "حصه التفاضل - المشتقات",
            zoomLink: "https://zoom.us/j/ZOOM_ID_SECONDARY_2",
            time: "من 6:00 إلى 8:00 مساءً يوم الإثنين"
        },
        homework: {
            title: "واجب النهايات",
            formLink: "https://forms.gle/FORM_ID_SECONDARY_2"
        }
    },
    
    // الصف الثالث الثانوي
    'secondary-3': {
        title: "الصف الثالث الثانوي",
        previousLessons: [
            {
                title: "حصه التكامل - الأساسيات",
                videoUrl: "https://www.youtube.com/embed/VIDEO_ID_1_SECONDARY_3",
                description: "مقدمة في التكامل غير المحدد"
            }
        ],
        nextLesson: {
            title: "حصه التكامل - طرق التكامل",
            zoomLink: "https://zoom.us/j/ZOOM_ID_SECONDARY_3",
            time: "من 4:00 إلى 6:00 مساءً يوم الثلاثاء"
        },
        homework: {
            title: "واجب التكامل الأساسي",
            formLink: "https://forms.gle/FORM_ID_SECONDARY_3"
        }
    }
};