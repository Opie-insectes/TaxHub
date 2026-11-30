// Activate by adding the script to apptax/admin/admin_view.py:
// `url_for(".static", filename="js/enhance_textarea.js")`
// in TaxrefView.render.
$(document).ready(function () {
    $("textarea").each(function() {
        var textarea = $(this);

        textarea.trumbowyg({
            lang: 'fr',
            btnsDef: {
                smallcaps: {
                    title: 'Petites capitales d’imprimeries',
                    ico: 'blockquote',
                    fn: () => {
                        textarea.trumbowyg('saveRange');
                        var range = textarea.trumbowyg('getRange');
                        var selectedText = textarea.trumbowyg('getRangeText');
                        var newSpan = $(`<span style="font-variant-caps: small-caps">${selectedText}</span>`)[0];
                        range.deleteContents();
                        range.insertNode(newSpan);
                        textarea.trumbowyg('restoreRange');
                        textarea.trumbowyg('syncCode');
                    },
                },
		uppercase: {
                    title: 'Majuscules',
                    ico: 'superscript',
                    fn: () => {
                        textarea.trumbowyg('saveRange');
                        var range = textarea.trumbowyg('getRange');
                        var selectedText = textarea.trumbowyg('getRangeText');
                        range.deleteContents();
                        range.insertNode(document.createTextNode(selectedText.toUpperCase()));
                        textarea.trumbowyg('restoreRange');
                        textarea.trumbowyg('syncCode');
                    },
		},
		lowercase: {
                    title: 'Minuscules',
                    ico: 'subscript',
                    fn: () => {
                        textarea.trumbowyg('saveRange');
                        var range = textarea.trumbowyg('getRange');
                        var selectedText = textarea.trumbowyg('getRangeText');
                        range.deleteContents();
                        range.insertNode(document.createTextNode(selectedText.toLowerCase()));
                        textarea.trumbowyg('restoreRange');
                        textarea.trumbowyg('syncCode');
                    },
		},
		ucfirst: {
                    title: 'Majuscule puis minuscules',
                    ico: 'subscript',
                    fn: () => {
                        textarea.trumbowyg('saveRange');
                        var range = textarea.trumbowyg('getRange');
                        var selectedText = textarea.trumbowyg('getRangeText');
			var newText = selectedText[0].toUpperCase() + selectedText.substring(1).toLowerCase();
                        range.deleteContents();
                        range.insertNode(document.createTextNode(newText));
                        textarea.trumbowyg('restoreRange');
                        textarea.trumbowyg('syncCode');
                    },
		},
            },
            btns: [
                ['viewHTML'],
                ['undo', 'redo'],
                ['strong', 'em', 'smallcaps', 'uppercase', 'lowercase', 'ucfirst'],
                ['unorderedList', 'orderedList'],
                ['removeformat'],
                ['template'] ,
            ],
            removeformatPasted: true,
            tagsToRemove: ['style', 'script'],
        });
    });
});
