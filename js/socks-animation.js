document.addEventListener('DOMContentLoaded', function() {
    const socksContainer = document.createElement('div');
    socksContainer.className = 'socks-container';
    document.body.appendChild(socksContainer);

    // Number of socks to create (reduced for better performance)
    const sockCount = 10;

    // Create socks
    for (let i = 0; i < sockCount; i++) {
        createSock(i);
    }

    // Create a new sock element
    function createSock(index) {
        const sock = document.createElement('div');
        const sockType = Math.floor(Math.random() * 4) + 1; // Now includes 4 sock types
        sock.className = `sock sock-${sockType}`;
        
        // Random position with more spread
        const startPos = 5 + Math.random() * 90; // Keep some margin from edges
        const duration = 20 + Math.random() * 20; // 20-40 seconds
        const delay = Math.random() * -30; // Stagger the start times more
        
        // Random size between 60px and 100px for better visibility
        const size = 60 + Math.random() * 40;
        
        // Random rotation with more variation
        const startRotation = -15 + Math.random() * 30; // -15 to 15 degrees
        const endRotation = startRotation + (Math.random() > 0.5 ? 30 : -30); // Rotate ±30° from start
        
        // Apply styles
        Object.assign(sock.style, {
            left: `${startPos}%`,
            width: `${size}px`,
            height: `${size * 1.5}px`,
            animation: `falling ${duration}s ease-in-out ${delay}s infinite`,
            transform: `rotate(${startRotation}deg)`
        });
        
        // Add subtle horizontal movement using CSS variables
        const horizontalMovement = (Math.random() * 100 - 50) * 2; // More pronounced movement
        sock.style.setProperty('--random-x', `${horizontalMovement}px`);
        
        // Add to container
        socksContainer.appendChild(sock);
        
        // Add event listener for when animation completes
        const handleAnimationEnd = () => {
            sock.remove();
            createSock(index);
            sock.removeEventListener('animationend', handleAnimationEnd);
        };
        
        sock.addEventListener('animationend', handleAnimationEnd);
    }
});
