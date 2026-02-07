function openExplorer(){
    const content = `
        <div class="tabs">
            <button class="tab active">Home</button>
            <button class="tab">Documents</button>
            <button class="tab">Downloads</button>
        </div>
        <div class="explorer-body">
            <ul>
                <li>📄 file1.txt</li>
                <li>📄 file2.txt</li>
                <li>📁 folderA</li>
            </ul>
        </div>
    `;
    makeWindow("explorer","File Explorer",content);
}

document.addEventListener("open-explorer", openExplorer);
