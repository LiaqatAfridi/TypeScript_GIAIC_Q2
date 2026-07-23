var _a, _b, _c;
(_a = document.getElementById('resumeForm')) === null || _a === void 0 ? void 0 : _a.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = document.getElementById('name').value;
    var profession = document.getElementById('profession').value;
    var email = document.getElementById('email').value;
    var phone = document.getElementById('phone').value;
    var address = document.getElementById('location').value;
    var objective = document.getElementById('objective').value;
    var education = document.getElementById('education').value;
    var experience = document.getElementById('experience').value;
    var skills = document.getElementById('skills').value;
    var languages = document.getElementById('languages').value;
    var reference = document.getElementById('reference').value;
    var headerColor = document.getElementById('headerColor').value;
    var leftColor = document.getElementById('leftColor').value;
    var rightColor = document.getElementById('rightColor').value;
    var lineStyle = document.getElementById('lineStyle').value;
    var profilePictureInput = document.getElementById('profilePicture');
    var profilePictureHTML = '';
    if (profilePictureInput.files && profilePictureInput.files[0]) {
        var profilePictureURL = URL.createObjectURL(profilePictureInput.files[0]);
        profilePictureHTML = "<img src=\"".concat(profilePictureURL, "\" alt=\"Profile Picture\">");
    }
    var resumeContent = "\n        <div class=\"resume-header\" style=\"background-color:".concat(headerColor, ";\">\n            ").concat(profilePictureHTML, "\n            <div>\n                <h2 contenteditable=\"true\">").concat(name, "</h2>\n                <h3 contenteditable=\"true\">").concat(profession, "</h3>\n            </div>\n        </div>\n        <div class=\"resume-main\">\n            <div class=\"resume-left\" style=\"background-color:").concat(leftColor, "; border-right-style:").concat(lineStyle, ";\">\n                <h3>Personal Information</h3>\n                <p contenteditable=\"true\">Email: ").concat(email, "</p>\n                <p contenteditable=\"true\">Phone: ").concat(phone, "</p>\n                <p contenteditable=\"true\">Address: ").concat(address, "</p>\n                <h3>Education</h3><p contenteditable=\"true\">").concat(education, "</p>\n                <h3>Skills</h3><p contenteditable=\"true\">").concat(skills, "</p>\n                <h3>Languages</h3><p contenteditable=\"true\">").concat(languages, "</p>\n            </div>\n            <div class=\"resume-right\" style=\"background-color:").concat(rightColor, ";\">\n                <h3>Objective</h3><p contenteditable=\"true\">").concat(objective, "</p>\n                <h3>Experience</h3><p contenteditable=\"true\">").concat(experience, "</p>\n                <h3>Reference</h3><p contenteditable=\"true\">").concat(reference, "</p>\n            </div>\n        </div>\n    ");
    var resumeOutput = document.getElementById('resumeOutput');
    if (resumeOutput) {
        resumeOutput.innerHTML = resumeContent;
    }
});
// Download functionality
(_b = document.getElementById('printButton')) === null || _b === void 0 ? void 0 : _b.addEventListener('click', function () {
    var resumeOutput = document.getElementById('resumeOutput');
    if (resumeOutput) {
        html2pdf(resumeOutput, {
            margin: [3, 3, 3, 3],
            filename: 'Resume.pdf',
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        });
    }
});
// Shareable link functionality
(_c = document.getElementById('shareButton')) === null || _c === void 0 ? void 0 : _c.addEventListener('click', function () {
    var _a, _b;
    var resumeOutput = (_a = document.getElementById('resumeOutput')) === null || _a === void 0 ? void 0 : _a.innerHTML;
    var username = (_b = document.getElementById('username')) === null || _b === void 0 ? void 0 : _b.value.trim();
    if (resumeOutput && username) {
        var shareableData = encodeURIComponent(resumeOutput);
        var shareableLink = "https://milestone5-resumify.vercel.app/viewResume.html?username=".concat(encodeURIComponent(username), "&data=").concat(shareableData);
        var shareableLinkInput = document.getElementById('shareableLink');
        if (shareableLinkInput) {
            shareableLinkInput.value = shareableLink;
            shareableLinkInput.select();
            document.execCommand("copy");
            alert("Shareable link copied to clipboard!");
        }
    }
    else {
        alert("Please enter a username and generate the resume first.");
    }
});
