document.getElementById('resumeForm')?.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = (document.getElementById('name') as HTMLInputElement).value;
    const profession = (document.getElementById('profession') as HTMLInputElement).value;
    const email = (document.getElementById('email') as HTMLInputElement).value;
    const phone = (document.getElementById('phone') as HTMLInputElement).value;
    const address = (document.getElementById('location') as HTMLInputElement).value;
    const objective = (document.getElementById('objective') as HTMLInputElement).value;
    const education = (document.getElementById('education') as HTMLInputElement).value;
    const experience = (document.getElementById('experience') as HTMLInputElement).value;
    const skills = (document.getElementById('skills') as HTMLInputElement).value;
    const languages = (document.getElementById('languages') as HTMLInputElement).value;
    const reference = (document.getElementById('reference') as HTMLInputElement).value;

    const headerColor = (document.getElementById('headerColor') as HTMLInputElement).value;
    const leftColor = (document.getElementById('leftColor') as HTMLInputElement).value;
    const rightColor = (document.getElementById('rightColor') as HTMLInputElement).value;
    const lineStyle = (document.getElementById('lineStyle') as HTMLSelectElement).value;

    const profilePictureInput = document.getElementById('profilePicture') as HTMLInputElement;
    let profilePictureHTML = '';
    if (profilePictureInput.files && profilePictureInput.files[0]) {
        const profilePictureURL = URL.createObjectURL(profilePictureInput.files[0]);
        profilePictureHTML = `<img src="${profilePictureURL}" alt="Profile Picture">`;
    }

    const resumeContent = `
        <div class="resume-header" style="background-color:${headerColor};">
            ${profilePictureHTML}
            <div>
                <h2 contenteditable="true">${name}</h2>
                <h3 contenteditable="true">${profession}</h3>
            </div>
        </div>
        <div class="resume-main">
            <div class="resume-left" style="background-color:${leftColor}; border-right-style:${lineStyle};">
                <h3>Personal Information</h3>
                <p contenteditable="true">Email: ${email}</p>
                <p contenteditable="true">Phone: ${phone}</p>
                <p contenteditable="true">Address: ${address}</p>
                <h3>Education</h3><p contenteditable="true">${education}</p>
                <h3>Skills</h3><p contenteditable="true">${skills}</p>
                <h3>Languages</h3><p contenteditable="true">${languages}</p>
            </div>
            <div class="resume-right" style="background-color:${rightColor};">
                <h3>Objective</h3><p contenteditable="true">${objective}</p>
                <h3>Experience</h3><p contenteditable="true">${experience}</p>
                <h3>Reference</h3><p contenteditable="true">${reference}</p>
            </div>
        </div>
    `;

    const resumeOutput = document.getElementById('resumeOutput');
    if (resumeOutput) {
        resumeOutput.innerHTML = resumeContent;
    }
});

// Download functionality
document.getElementById('printButton')?.addEventListener('click', () => {
    const resumeOutput = document.getElementById('resumeOutput');
    if (resumeOutput) {
        html2pdf(resumeOutput, {
            margin: [3, 3, 3, 3],
            filename: 'Resume.pdf',
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        });
    }
});
declare const html2pdf: any;


// Shareable link functionality
document.getElementById('shareButton')?.addEventListener('click', () => {
    const resumeOutput = document.getElementById('resumeOutput')?.innerHTML;
    const username = (document.getElementById('username') as HTMLInputElement)?.value.trim();

    if (resumeOutput && username) {
        const shareableData = encodeURIComponent(resumeOutput);
        const shareableLink = `https://milestone5-resumify.vercel.app/viewResume.html?username=${encodeURIComponent(username)}&data=${shareableData}`;
        
        const shareableLinkInput = document.getElementById('shareableLink') as HTMLInputElement;
        if (shareableLinkInput) {
            shareableLinkInput.value = shareableLink;
            shareableLinkInput.select();
            document.execCommand("copy");
            alert("Shareable link copied to clipboard!");
        }
    } else {
        alert("Please enter a username and generate the resume first.");
    }
});
