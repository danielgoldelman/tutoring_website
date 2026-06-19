// Sample Google Docs data structure
const docData = [
    { 
        title: "Outlining Template", 
        viewingId: "2PACX-1vSBotrHT_Z8KopTggL-LmvTpofC3dccVFvOuoooM2ZofyBhNH9e43b7z_uu1pZhUTKMo2jtc15oPIiD", 
        docId: "1pfrIDRzD0p3-DKdgVh2i7zwHlMFQ5Y49lGFFC8SNxCY",
        previewUrl: ""
    },
    { 
        title: "Changes Over Time Outline", 
        viewingId: "2PACX-1vTMMHvzc2xm20t_qncwQ2Mjrfb3EAu9X5vLyO1EFndRtD7F1W4viGvXPUya_nTtdo44Tf0MVQV_32f1", 
        docId: "1LiLzagWnEpBuWFGOtcaYlQ7hPQZbBSuUexMmYXx4SXk",
        previewUrl: ""
    },
    { 
        title: "Compare / Contrast Frames", 
        viewingId: "2PACX-1vRku50r7OwwcccUcArJ4SH7kqiElZAv6Nm9VHyj-vnU8egN9kCjw2t_rga5ebOUJurFUj9FnYVlQPMM", 
        docId: "1nKhU9AI7Ft_MmunzEJ7OM9b62eJMltzS_L6LNbr-iBA",
        previewUrl: ""
    },
    { 
        title: "Give Two Examples", 
        viewingId: "2PACX-1vSihqHAPVq5sfGoO2sUPikZGPbN2ZAE-jMT-h4524dwQbOn6xFIenLYp9ymwA1gcNPmrMocEvGkhxOq", 
        docId: "1U7i5h1c4GEM75ohXD5apk14lXvijRWuNvyhkOp-V-7I",
        previewUrl: ""
    },
    { 
        title: "One Paragraph Outline", 
        viewingId: "2PACX-1vT-aEO47fc-IYw5crPc_ybK7BYPwQablSQBjv7TEDfgvllh98-acvPOz7kfJIcyFaLWWzPyNBnfrI-O", 
        docId: "13ntEI1hZLYeEsNwVaOxImABvffgEDTfSuyscrhY-oqE",
        previewUrl: ""
    },
    { 
        title: "KWL", 
        viewingId: "2PACX-1vT-aEO47fc-IYw5crPc_ybK7BYPwQablSQBjv7TEDfgvllh98-acvPOz7kfJIcyFaLWWzPyNBnfrI-O", 
        docId: "13ntEI1hZLYeEsNwVaOxImABvffgEDTfSuyscrhY-oqE",
        previewUrl: ""
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('doc-grid');

    if (!grid) {
        console.error("Element with ID 'doc-grid' not found.");
        return;
    }

    docData.forEach(data => {
        const card = document.createElement('a'); 
        card.className = 'doc-card';

        const viewingUrl = `https://docs.google.com/document/d/e/${data.viewingId}/pub?embedded=true`;
        
        card.href = `https://docs.google.com/document/d/${data.docId}/edit?usp=sharing`;
        
        card.target = "_blank"; 
        card.rel = "noopener noreferrer";

        // Added styling to make iframe take up full width and a solid preview height (e.g., 500px)
        card.innerHTML = `
            <div class="doc-title-container">
                <h3>${data.title}</h3>
            </div>
            <iframe class="doc-preview" 
                    src="${viewingUrl}" 
                    title="${data.title} Preview"
                    frameborder="0"
                    style="pointer-events: none; width: 100%; height: 500px; display: block;">
            </iframe>
        `;

        grid.appendChild(card);
    });
});