/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav button');
var $vlinks = $('#site-nav .visible-links');
var $hlinks = $('#site-nav .hidden-links');

function updateNav() {
  if (!$nav.is(':visible') || $nav.width() <= 0) {
    return;
  }

  // Measure the current layout rather than relying on widths from an earlier
  // viewport. Fonts, logos and the theme control can all affect the space.
  $vlinks.append($hlinks.children());
  $btn.addClass('hidden');

  function availableSpace() {
    return $nav.width() - ($btn.hasClass('hidden') ? 0 : $btn.outerWidth() + 12);
  }

  // Keep the home link visible; each iteration moves one item, so this loop
  // also terminates if the header is temporarily narrower than the home link.
  while ($vlinks.children().length > 1 && $vlinks.width() > availableSpace()) {
    $vlinks.children().last().prependTo($hlinks);
    $btn.removeClass('hidden');
  }

  if (!$hlinks.children().length) {
    $btn.removeClass('close');
    $hlinks.addClass('hidden');
  }
  $btn.attr('count', $hlinks.children().length);
}

// Window listeners
$(window).on('load resize', updateNav);

$btn.on('click', function() {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close');
});

updateNav();
