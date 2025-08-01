// متغير لتخزين الصف الحالي
let currentGrade = '';

// عرض الأقسام الفرعية
function showSubGrades(level) {
    document.getElementById('primary-sub-grades').style.display = 'none';
    document.getElementById('prep-sub-grades').style.display = 'none';
    document.getElementById('secondary-sub-grades').style.display = 'none';
    
    document.getElementById(level + '-sub-grades').style.display = 'block';
}

// عرض خيارات الدرس
function showLessonOptions(grade) {
    document.getElementById('main-content').style.display = 'none';
    document.getElementById('lesson-options').style.display = 'grid';
    currentGrade = grade;
}

// العودة إلى الأقسام الرئيسية
function backToGrades() {
    document.getElementById('main-content').style.display = 'block';
    document.getElementById('lesson-options').style.display = 'none';
    document.getElementById('previous-lesson').style.display = 'none';
    document.getElementById('next-lesson').style.display = 'none';
    document.getElementById('homework').style.display = 'none';
}

// العودة إلى خيارات الدرس
function backToOptions() {
    document.getElementById('lesson-options').style.display = 'grid';
    document.getElementById('previous-lesson').style.display = 'none';
    document.getElementById('next-lesson').style.display = 'none';
    document.getElementById('homework').style.display = 'none';
}

// عرض ملخص الحصص الفائتة
function showPreviousLesson() {
    const gradeData = curriculumData[currentGrade];
    
    let content = `
        <h2 style="color: var(--accent); text-align: center;">ملخص الحصص الفائتة - ${gradeData.title}</h2>
    `;
    
    gradeData.previousLessons.forEach(lesson => {
        content += `
            <h3 style="color: var(--primary); margin: 20px 0;">${lesson.title}</h3>
            <div class="video-container">
                <iframe src="${lesson.videoUrl}" frameborder="0" allowfullscreen></iframe>
            </div>
            <p>${lesson.description}</p>
            <hr style="margin: 20px 0;">
        `;
    });
    
    content += `<a href="#" class="back-btn" onclick="backToOptions()"><i class="fas fa-arrow-left"></i> العودة</a>`;
    
    document.getElementById('previous-lesson').innerHTML = content;
    document.getElementById('lesson-options').style.display = 'none';
    document.getElementById('previous-lesson').style.display = 'block';
}

// عرض الحصة القادمة
function showNextLesson() {
    const gradeData = curriculumData[currentGrade];
    
    const content = `
        <h2 style="color: var(--accent); text-align: center;">الحصة القادمة - ${gradeData.title}</h2>
        
        <a href="${gradeData.nextLesson.zoomLink}" class="zoom-link" target="_blank">
            <i class="fas fa-video"></i> دخول الحصة على زووم
        </a>
        
        <div class="lesson-info">
            <h4>معلومات الحصة:</h4>
            <p>${gradeData.nextLesson.title}</p>
            <p>${gradeData.nextLesson.time}</p>
        </div>
        
        <div class="instructions">
            <h4>تعليمات دخول الحصة:</h4>
            <ul>
                <li>يفضل فتح الكاميرا</li>
                <li>عدم إثارة الفوضى في الشات</li>
                <li>الالتزام بحل الواجب</li>
                <li>الحضور في الوقت المحدد</li>
            </ul>
        </div>
        
        <a href="#" class="back-btn" onclick="backToOptions()"><i class="fas fa-arrow-left"></i> العودة</a>
    `;
    
    document.getElementById('next-lesson').innerHTML = content;
    document.getElementById('lesson-options').style.display = 'none';
    document.getElementById('next-lesson').style.display = 'block';
}

// عرض الواجب
function showHomework() {
    const gradeData = curriculumData[currentGrade];
    
    const content = `
        <h2 style="color: var(--accent); text-align: center;">واجب الحصة - ${gradeData.title}</h2>
        
        <div style="text-align: center; margin: 30px 0;">
            <i class="fas fa-arrow-down" style="color: var(--danger); font-size: 2rem;"></i>
            <h3>${gradeData.homework.title}</h3>
            ${gradeData.homework.deadline ? `<p>الموعد النهائي: ${gradeData.homework.deadline}</p>` : ''}
        </div>
        
        <a href="${gradeData.homework.formLink}" class="homework-link" target="_blank">
            <i class="fas fa-external-link-alt"></i> الذهاب لنموذج الواجب
        </a>
        
        <div class="homework-instructions">
            <h4>تعليمات حل الواجب:</h4>
            <ul>
                <li>اقرأ الأسئلة بعناية</li>
                <li>استخدم القلم والورقة لحل المسائل</li>
                <li>تأكد من إجاباتك قبل الإرسال</li>
                ${gradeData.homework.deadline ? `<li>الموعد النهائي: ${gradeData.homework.deadline}</li>` : '<li>الموعد النهائي: قبل الحصة القادمة</li>'}
            </ul>
        </div>
        
        <a href="#" class="back-btn" onclick="backToOptions()"><i class="fas fa-arrow-left"></i> العودة</a>
    `;
    
    document.getElementById('homework').innerHTML = content;
    document.getElementById('lesson-options').style.display = 'none';
    document.getElementById('homework').style.display = 'block';
}

// تهيئة الصفحة عند التحميل
document.addEventListener('DOMContentLoaded', function() {
    console.log('تم تحميل الموقع بنجاح');
});