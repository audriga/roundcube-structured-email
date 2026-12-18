rcmail.render_structured_data = function() {
    var jsonLdContainer = $('div#message-objects div#jsonDiv p#jsonDivP');
    if (jsonLdContainer.length === 0) {
        return;
    }

    var jsonLdString = jsonLdContainer.text();
    if (!jsonLdString) {
        return;
    }

    var jsonLd = JSON.parse(jsonLdString);

    if (typeof jsonLd === 'string') {
        jsonLd = JSON.parse(jsonLd);
    }

    if (Array.isArray(jsonLd)) {
        jsonLd = jsonLd[0];
    }

    if (jsonLd === null || jsonLd === undefined) {
        return;
    }

    var messageObjects = $('div#message-objects');
    if (messageObjects.length === 0) {
        return;
    }

    var structuredDataContainer = $('<div class="info structured-data-container" style="width:100%;display:flex;flex-direction:column;">');

    var ldwcRenderer = document.createElement('type-renderer');
    ldwcRenderer.setAttribute('data', JSON.stringify(jsonLd));
    ldwcRenderer.addEventListener('renderer-error', (event) => {
        console.error('LDWC Render Error:', event.detail.message, event.detail.error);
    });

    structuredDataContainer.append(ldwcRenderer);
    messageObjects.append(structuredDataContainer);
};
