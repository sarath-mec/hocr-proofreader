'use strict';

var Loader = {
    onDocumentReady: function (callback) {
        if (document.readyState != 'loading') callback();
        else document.addEventListener('DOMContentLoaded', callback);
    },

    fetchUrl: function (url, callback) {
        var request = new XMLHttpRequest();
        request.open('GET', url);
        request.onload = function () {
            if (request.status >= 200 && request.status < 400) {
                callback(null, request.responseText);
            } else {
                callback(new Error('Error loading url "' + url + '": HTTP error: ' + request.status + ' ' + request.statusText));
            }
        };
        request.onerror = function () {
            callback(new Error('Error loading url "' + url + '": HTTP connection error'));
        };
        request.send();
    },

    handleError: function (err) {
        alert(err.message); // TODO
    }
}

Loader.onDocumentReady(function () {
    var hocrProofreader = new HocrProofreader({
        layoutContainer: 'layout-container',
        editorContainer: 'editor-container'
    });

    document.getElementById('toggle-layout-image').addEventListener('click', function () {
        hocrProofreader.toggleLayoutImage();
    });

    document.getElementById('zoom-page-full').addEventListener('click', function () {
        hocrProofreader.setZoom('page-full');
    });

    document.getElementById('zoom-page-width').addEventListener('click', function () {
        hocrProofreader.setZoom('page-width');
    });

    document.getElementById('zoom-original').addEventListener('click', function () {
        hocrProofreader.setZoom('original');
    });

    document.getElementById('button-save').addEventListener('click', function () {
        var hocr = hocrProofreader.getHocr();

        // Create a Blob from the hocr content
        const blob = new Blob([hocr], { type: 'text/html' });

        // Create a download link
        const downloadLink = document.createElement('a');
        downloadLink.href = URL.createObjectURL(blob);
        downloadLink.download = 'output.hocr';

        // Append the link to the document and trigger the download
        document.body.appendChild(downloadLink);
        downloadLink.click();

        // Remove the link from the document
        document.body.removeChild(downloadLink);
        URL.revokeObjectURL(downloadLink.href);
    });

    var hocrBaseUrl = 'demo/';
    var hocrUrl = hocrBaseUrl + 'demo.hocr';

    Loader.fetchUrl(hocrUrl, function (err, hocr) {
        if (err) return Loader.handleError(err);

        hocrProofreader.setHocr(hocr, hocrBaseUrl);
    });
});