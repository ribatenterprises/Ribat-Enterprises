// Simple version - add this to your existing script.js
setTimeout(() => {
    const popup = document.createElement('div');
    popup.innerHTML = `
        <div style="
            position: fixed; 
            top: 0; left: 0; 
            width: 100%; height: 100%; 
            background: rgba(0,0,0,0.8); 
            z-index: 9999; 
            display: flex; 
            justify-content: center; 
            align-items: center;
            animation: fadeIn 0.5s;
        ">
            <div style="
                position: relative; 
                background: white; 
                padding: 20px; 
                border-radius: 15px; 
                max-width: 90%; 
                max-height: 90%;
            ">
                <button onclick="this.parentElement.parentElement.remove()" style="
                    position: absolute; 
                    top: 10px; 
                    right: 15px; 
                    background: black; 
                    color: white; 
                    border: none; 
                    border-radius: 50%; 
                    width: 30px; 
                    height: 30px; 
                    cursor: pointer;
                ">×</button>
                <img src="style/assets/FT2 deadline.jpeg" alt="Promotional" style="max-width: 100%; max-height: 80vh; border-radius: 10px; border:2px solid black;">
                </div>
        </div>
    `;
    
    // Add animation style
    const style = document.createElement('style');
    style.textContent = `@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`;
    document.head.appendChild(style);
    document.body.appendChild(popup);

    // const goToEmi=function(){
    //     window.location('emi.html')
    // }
    // popup.addEventListener('click', goToEmi)
}, 2000);