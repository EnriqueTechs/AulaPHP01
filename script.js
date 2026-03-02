function initVideoPage() {
    const videos = {'Spinner':'video.mp4', 'Summoner Wars':'video2.mp4', 'Zelda':'video3.mp4'};
    const videoElement = document.getElementById("video");
    const linkContainer = document.getElementById("linkvideos");
    if (!videoElement || !linkContainer) return;

    const sourceElement = videoElement.querySelector("source");
    linkContainer.innerHTML = '';

    Object.keys(videos).forEach(function(videoTitle) {
        const link = document.createElement("a");
        link.href = "#";
        link.textContent = videoTitle;
        link.style.display = "block";

        link.addEventListener("click", function(event) {
            event.preventDefault();
            sourceElement.src = videos[videoTitle];
            videoElement.load();
            videoElement.play();
        });

        linkContainer.appendChild(link);
    });
}

document.addEventListener('DOMContentLoaded', function() {

    const links = document.querySelectorAll('a[data-target]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const url = this.getAttribute('href');       // arquivo a ser carregado
            const targetSelector = this.getAttribute('data-target');
            const target = document.querySelector(targetSelector);

            // Carregar o conteúdo da página com FETCH
            fetch(url)
                .then(response => response.text())
                .then(html => {

                    target.innerHTML = html; // conteúdo carregado

                    // Atualizar link ativo (opcional)
                    links.forEach(l => l.classList.remove('active'));
                    this.classList.add('active');

                    // Se a página carregada contém o vídeo, inicializa os links
                    initVideoPage();
                })
                .catch(err => {
                    target.innerHTML = "<p>Erro ao carregar conteúdo.</p>";
                    console.error(err);
                });
        });
    });

});
