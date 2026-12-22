// ==UserScript==
// @name         New Advent Cleaner
// @namespace    http://tampermonkey.net/
// @version      2026-12-21
// @description  Clean up authors I don't want to see.
// @author       ajz
// @require      https://code.jquery.com/jquery-3.7.1.slim.min.js
// @match        http*://*newadvent.org
// @match        https://www.newadvent.org/
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        none
// ==/UserScript==

(function () {
  var $ = jQuery;

  $(document).ready(function () {
    // Remove specific authors
    $('span.newsbyline:contains("Kathryn Jean Lopez")').parent().remove();
    $('span.newsbyline:contains("George Weigel")').parent().remove();
    $('span.newsbyline:contains("Charles Pope")').parent().remove();
    $('span.newsbyline:contains("Chris Stefanick")').parent().remove();
    $('span.newsbyline:contains("Robert Royal")').parent().remove();
    $('span.newsbyline:contains("Terry Mattingly")').parent().remove();

    // Remove posts by site
    $('a[href*="pillarcatholic.com"]').parent().remove();

    // Clean up separators
    $('hr[color="lightgray"] + hr[color="lightgray"]').remove();
  });
})();
