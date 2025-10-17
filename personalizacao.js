setTimeout(function(){
    var html_nome_numero = "<div style='display:none;' class='div_propertie_camisa'> <div class='form-group'> <label class='form-label'>Nome na camisa</label> <input type='text' name='properties[Nome na camisa]' class='form-control nome-camisa'> </div><div class='form-group'> <label class='form-label'>Número na camisa</label> <input type='number' name='properties[Número na camisa]' class='form-control numero-camisa'> </div></div>";

//$(html_nome_numero).insertAfter("#product_form > .js-product-variants");
//$(html_nome_numero).insertAfter('form.js-product-form > .js-product-variants');
//var item_buy = document.querySelector(".item-product");

$("form#product_form > .js-product-variants").each(function (index) {
    $(this).after(html_nome_numero);
});


//var form_pagina_inicial = $(".item-buy-variants form.js-product-form");

//console.log("Item buy: " + item_buy);

var possiveis_valores = ['Com Personalização', 'COM PERSONALIZAÇÃO', 'Com personalização', 'Com personalização (Nome + Número)', 'com personalização', 'Sim', 'SIM', 'sim', 'com modificação', 'COM MODIFICAÇÃO', 'Com modificação', 'Quero meu nome', 'Personalizada', 'Nome + numero (+ R$30,00)'];

$("a[data-option='COM PERSONALIZAÇÃO']").click(function () {
    //
    $('.div_propertie_camisa').show();
});

$("a[data-option='SEM PERSONALIZAÇÃO']").click(function () {
    //
    $('.div_propertie_camisa').hide();
    $(".div_propertie_camisa input").val("");

});

for (var i = 0; i < possiveis_valores.length; i++) {
    var query = 'select option:contains("' + possiveis_valores[i] + '")';

    if ($(query).length > 0) {
        var possiveis_valores_string = possiveis_valores.join(" ");
        $(query).each(function (index) {

            var select = $(this).parent();
            //vai subindo os elementos pai até encontrar o FORM
            var form = select.parents('form#product_form');
            //encontra a div customizada no form
            var div_customizada = form.find('.div_propertie_camisa');

            if (possiveis_valores_string.indexOf(select.val()) != -1) {
                div_customizada.show();
                form.find('.nome-camisa').focus();
            }

            select.change(function () {
                if (possiveis_valores_string.indexOf(select.val()) != -1) {
                    $(".item-buy-variants form#product_form").each(function (index) {
                        var elemento_atual = $(this);
                        var elemento_imagem = elemento_atual.parents('.item-image');
                        var altura_imagem = elemento_imagem.height();
                        //console.log('altura imagemm!');
                        elemento_atual.css('overflow-x', 'hidden');
                        elemento_atual.css('width', 'auto');
                        elemento_atual.css('height', (altura_imagem - 50) + 'px');
                        elemento_atual.css('overflow-y', 'scroll');
                    });

                    div_customizada.show();

                    form.find('.nome-camisa').focus();
                } else {
                    $(".div_propertie_camisa input").val("");
                    div_customizada.hide();
                }
            });
        });
    }
}

}, 1000);
