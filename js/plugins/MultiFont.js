/*:
 * @target MZ
 * @plugindesc Define fontes diferentes para menus e mensagens
 * @author Fábio Zimermann
 */

(() => {
    Window_Base.prototype.standardFontFace = function() {
        return "GameFont"; // continua sendo a fonta global
    };

    Window_Message.prototype.standarFontFace = function() {
        return "mplus-1m-regular.woff";
    };

    Window_MenuCommand.prototype.standardFontFace = function() {
        return "mplus-1m-regular.woff";
    };
})();
