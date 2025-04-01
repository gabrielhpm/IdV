
(() => {
    // Pré-carregamento das imagens de layers
    const _DataManager_isDatabaseLoaded = DataManager.isDatabaseLoaded;

    DataManager.isDatabaseLoaded = function() {
        if (!_DataManager_isDatabaseLoaded.call(this)) {
            return false;  // Se o banco de dados não estiver carregado, retorna falso
        }

        // Carregar as imagens personalizadas
        loadLayerImages();

        return true;
    };

    // Função para carregar as imagens dos layers
    function loadLayerImages() {
        ImageManager.loadBitmap('img/layers/', '01sombras');
        ImageManager.loadBitmap('img/layers/', '01brilho');
        ImageManager.loadBitmap('img/layers/', '01glow');
    }

})();