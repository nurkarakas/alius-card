var swiper = new Swiper(".mainSwiper", {
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      renderBullet: function (index, className) {
        return '<span class="' + className + '">' + (index + 1) + "</span>";
      },
      loop: true,
      speed: 950,
      autoplay: {
        delay: 5000,
      },
    },
  });
  var swiper = new Swiper(".whySwiper", {
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      renderBullet: function (index, className) {
        return '<span class="' + className + '">' + (index + 1) + "</span>";
      },
      loop: true,
      speed: 950,
      autoplay: {
        delay: 5000,
      },
    },
  });
  var swiper = new Swiper(".cardSwiper", {
    slidesPerView: 5,
    spaceBetween: 10,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    loop: true,
    speed: 950,
    autoplay: {
      delay: 5000,
    },
    breakpoints: {
      0:{
        slidesPerView: 1
      },
      576: {
        slidesPerView: 2
      },
      768: {
        slidesPerView: 3
      },
      992: {
        slidesPerView: 4
      },
      1400: {
        slidesPerView: 5
      }
    }
  });
  var swiper = new Swiper(".infoSwiper", {
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    loop: true,
    speed: 950,
  });
  var swiper = new Swiper(".blackSwiper", {
    navigation: {
      nextEl: ".black-swiper-button-next",
      prevEl: ".black-swiper-button-prev",
    },
    loop: true,
    speed: 950,
  });
  var swiper = new Swiper(".goldSwiper", {
    navigation: {
      nextEl: ".gold-swiper-button-next",
      prevEl: ".gold-swiper-button-prev",
    },
    loop: true,
    speed: 950,
  });
  var swiper = new Swiper(".platSwiper", {
    navigation: {
      nextEl: ".plat-swiper-button-next",
      prevEl: ".plat-swiper-button-prev",
    },
    loop: true,
    speed: 950,
  });
  var swiper = new Swiper(".blueSwiper", {
    navigation: {
      nextEl: ".blue-swiper-button-next",
      prevEl: ".blue-swiper-button-prev",
    },
    loop: true,
    speed: 950,
  });
  var swiper = new Swiper(".pinkSwiper", {
    navigation: {
      nextEl: ".pink-swiper-button-next",
      prevEl: ".pink-swiper-button-prev",
    },
    loop: true,
    speed: 950,
  });
  var swiper = new Swiper(".greenSwiper", {
    navigation: {
      nextEl: ".green-swiper-button-next",
      prevEl: ".green-swiper-button-prev",
    },
    loop: true,
    speed: 950,
  });
  var swiper = new Swiper(".redSwiper", {
    navigation: {
      nextEl: ".red-swiper-button-next",
      prevEl: ".red-swiper-button-prev",
    },
    loop: true,
    speed: 950,
  });
  $(function () {
    //----- OPEN
    $('[data-popup-open]').on('click', function (e) {
        var targeted_popup_class = jQuery(this).attr('data-popup-open');
        $('[data-popup="' + targeted_popup_class + '"]').fadeIn(350);

        e.preventDefault();
    });

    //----- CLOSE
    $('[data-popup-close]').on('click', function (e) {
        var targeted_popup_class = jQuery(this).attr('data-popup-close');
        $('[data-popup="' + targeted_popup_class + '"]').fadeOut(350);

        e.preventDefault();
    });
});
  $(function () {
    $(".ddl-select").each(function () {
      $(this).hide();
      var $select = $(this);
      var _id = $(this).attr("id");
      var wrapper = document.createElement("div");
      wrapper.setAttribute("class", "ddl ddl_" + _id);
  
      var input = document.createElement("input");
      input.setAttribute("type", "text");
      input.setAttribute("class", "ddl-input");
      input.setAttribute("id", "ddl_" + _id);
      input.setAttribute("readonly", "readonly");
      input.setAttribute(
        "placeholder",
        $(this)[0].options[$(this)[0].selectedIndex].innerText
      );
  
      $(this).before(wrapper);
      var $ddl = $(".ddl_" + _id);
      $ddl.append(input);
      $ddl.append("<div class='ddl-options ddl-options-" + _id + "'></div>");
      var $ddl_input = $("#ddl_" + _id);
      var $ops_list = $(".ddl-options-" + _id);
      var $ops = $(this)[0].options;
      for (var i = 0; i < $ops.length; i++) {
        $ops_list.append(
          "<div data-value='" +
            $ops[i].value +
            "'>" +
            $ops[i].innerText +
            "</div>"
        );
      }
  
      $ddl_input.click(function () {
        $ddl.toggleClass("active");
      });
      $ddl_input.blur(function () {
        $ddl.removeClass("active");
      });
      $ops_list.find("div").click(function () {
        $select.val($(this).data("value")).trigger("change");
        $ddl_input.val($(this).text());
        $ddl.removeClass("active");
      });
    });
  });
  

  $(".faqwell .item").click(function() {
    if ($(this).hasClass("show")) {
        $(".faqwell .item").removeClass("show");
        $(".faqwell .item").find(".fs-content").slideUp(100);
        $(this).find(".plus").slideDown(1);
        $(this).find(".minus").slideUp(1);
        return true;
    }
    $(".faqwell .item").removeClass("show");
    $(".faqwell .item").find(".fs-content").slideUp(100);
    $(this).addClass("show");
   
    $(this).find(".fs-content").slideDown(100);
    $(this).find(".minus").slideDown(1);
    $(this).find(".plus").slideUp(1);
   
  });

  document.querySelector('.filters').addEventListener('click', function (event) {
    event.preventDefault();
    if (event.target.closest('.navLink')) {
      const isActive = event.target.matches('.active');
      for (const current of document.querySelectorAll('.filters .navLink.active')) {
        current.classList.remove('active');
      }
      for (const current of document.querySelectorAll('.filter.block')) {
        current.classList.remove('block');
      }
      event.target.classList.toggle('active', !isActive);
      if (!isActive) {
        document.querySelector(event.target.getAttribute('href')).classList.add('block');
      }
    }
  });
 

