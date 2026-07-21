// VeriTrail Reusable Preloader Component
document.addEventListener("DOMContentLoaded", () => {
    // 1. Inject Preloader Styles into <head>
    const style = document.createElement("style");
    style.innerHTML = `
        #pagePreloader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background-color: var(--vt-bg-top);
            z-index: 9999;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            transition: opacity 0.6s cubic-bezier(0.25, 1, 0.5, 1), visibility 0.6s;
        }

        .preloader-spinner {
            width: 2.5rem;
            height: 2.5rem;
            background-color:transparent;
            border-radius: 50%;
            border: 2px solid var(--vt-primary-dark);
            border-top: 2px solid transparent;
            -webkit-animation: 1s spin linear infinite;
            animation: 1s spin linear infinite;
            margin-top: 1.5rem;
        }

        @-webkit-keyframes spin {
            from {
                -webkit-transform: rotate(0deg);
                transform: rotate(0deg);
            }
            to {
                -webkit-transform: rotate(360deg);
                transform: rotate(360deg);
        

        [data-bs-theme="dark"] .preloader-spinner {
            background-color: var(--vt-accent-tan);
        }

        @keyframes spin {
            from {
                -webkit-transform: rotate(0deg);
                transform: rotate(0deg);
            }
            to {
                -webkit-transform: rotate(360deg);
                transform: rotate(360deg);
            }
}   
    `;
    document.head.appendChild(style);

    // 2. Build and Inject Preloader HTML as the first element of <body>
    const preloaderDiv = document.createElement("div");
    preloaderDiv.id = "pagePreloader";
    preloaderDiv.innerHTML = `
        <!-- Center Stage Welcome Component -->
        <div class="text-center">
            <h3 class="display-5 fw-bold mb-1" style="color: var(--vt-primary-dark); font-weight: 800;">
                Welcome to Veri<span style="color: var(--vt-accent-tan); font-weight: 300;">Trail</span>
            </h3>
            <p class="text-uppercase tracking-wide opacity-75 small mb-0" style="font-size: 0.85rem; letter-spacing: 0.35em;">
                The Verifiable Logistics Chain
            </p>
            
            <!-- The visual animated loader dot -->
            <div class="preloader-spinner mx-auto"></div>
        </div>
    `;
    
    // Insert at the absolute beginning of the body
    document.body.insertBefore(preloaderDiv, document.body.firstChild);
    
    // Update preloader moon/sun icon based on current active theme preference
    const preloaderThemeIcon = document.getElementById("preloaderThemeIcon");
    if (preloaderThemeIcon && localStorage.getItem("vt-theme-lock") === "dark") {
        preloaderThemeIcon.className = "bi bi-sun-fill opacity-50 fs-5";
    }
});

// 3. Handle smooth fade-out when everything on the page finishes loading
window.addEventListener("load", () => {
    const preloader = document.getElementById("pagePreloader");
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = "0";
            preloader.style.visibility = "hidden";
            
            // Clean up the DOM after transition completes to keep it lightweight
            setTimeout(() => {
                preloader.remove();
            }, 600);
        }, 800); // 800ms visual buffer to show off the splash animation
    }
});