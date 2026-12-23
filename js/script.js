$(function(){

	$(".navbar a, footer a").on("click", function(event){

		event.preventDefault();
		var hash = this.hash;
		if (!hash) return;

		var target = $(hash);
		if (!target.length) return;

		$('body,html').animate({scrollTop: target.offset().top}, 1000, function(){
			window.location.hash = hash;
		});

	});

	// Pré-remplissage formulaire depuis les boutons de devis
	$(document).on("click", ".devis-btn", function(e){
		e.preventDefault();
		var service = $(this).data("service");
		var message = $(this).data("message");

		// Pré-remplir les champs
		if(service) {
			$("#service-type").val(service);
		}
		if(message) {
			$("#message").val(message);
		}

		// Afficher le badge du service sélectionné
		if(service) {
			$("#service-badge-text").text("Demande : " + service);
			$("#service-badge").show();
		}

		// Scroll vers le formulaire
		$('body,html').animate({scrollTop: $("#contact").offset().top - 70}, 900, function(){
			$("#firstname").focus();
		});
	});


	// Lightbox portfolio
	$(document).on("click", ".portfolio-lightbox", function(){
		var img = $(this).data("img");
		var caption = $(this).data("caption");
		$("#portfolioModalImg").attr("src", img).attr("alt", caption);
		$("#portfolioModalCaption").text(caption);
		new bootstrap.Modal(document.getElementById("portfolioModal")).show();
	});

	$('#contact-form').submit(function(e){
		e.preventDefault();
		$('.comments').empty();
		$('#contact-form .thank-you').remove();

		// Site statique (GitHub Pages) : la demande part sur WhatsApp au lieu d'un script PHP
		var data = {
			firstname: $.trim($('#firstname').val()),
			name: $.trim($('#name').val()),
			email: $.trim($('#email').val()),
			phone: $.trim($('#phone').val()),
			service: $('#service-type').val(),
			message: $.trim($('#message').val())
		};

		var errors = {
			firstname: data.firstname ? "" : "Je veux connaitre ton prénom !",
			name: data.name ? "" : "Et oui je veux tout savoir. Même ton nom !",
			email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ? "" : "Ce n'est pas un email valide.",
			phone: /^[0-9 +]*$/.test(data.phone) ? "" : "Que des chiffres, des espaces et le +.",
			message: data.message ? "" : "Décrivez votre projet s'il vous plaît."
		};

		var hasError = false;
		$.each(errors, function(field, error){
			if (!error) return;
			$("#" + field + " + .comments").text(error);
			hasError = true;
		});
		if (hasError) return;

		var lines = [
			"Bonjour Seydou, demande de devis depuis le site :",
			"Nom : " + data.firstname + " " + data.name,
			"Email : " + data.email
		];
		if (data.phone) lines.push("Téléphone : " + data.phone);
		if (data.service) lines.push("Projet : " + data.service);
		lines.push("", data.message);

		var url = "https://wa.me/221771127610?text=" + encodeURIComponent(lines.join("\n"));
		if (!window.open(url, "_blank")) window.location.href = url;

		$("#contact-form").append("<p class='thank-you'>WhatsApp s'ouvre avec votre demande : il ne reste qu'à appuyer sur Envoyer. Merci !</p>");
		$('#contact-form')[0].reset();
	});

});