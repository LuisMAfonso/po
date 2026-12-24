<?php
  require_once('vendor/autoload.php');
  use Detection\MobileDetect;
  $detect = new MobileDetect();

  if ( isset( $_GET['c'] )) { $c = $_GET['c'];  } else { $c = 0; };

?>

<!DOCTYPE html>
<html>
  <head>
  <meta charset="utf-8">
  <title>TM7 Order</title>
    <link rel="shortcut icon" href="../favicon.ico?v=2" />
    <meta name="msapplication-TileColor" content="#ffffff">
    <meta name="theme-color" content="#009a3b">

    <meta name="viewport" content="width=device-width, initial-scale=1.0" charset="utf-8">
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/>
    <meta http-equiv="X-UA-Compatible" content="IE=edge"/>

    <link rel="stylesheet" href="css/TM7preSA.css?t=2.0">
    <link href="css/materialdesignicons.min.css" media="all" rel="stylesheet" type="text/css" /> 

    <script>
      var isMobile = '<?php echo $detect->isMobile(); ?>';
      var consultant = '<?php echo $c ?>';
    </script>

  </head>
  <body class="page-photo">

    <header class="primary-header">
      <div class="primary-header__content">
        <div class="TMOD_image">
          <img src="images/Vorwerk_TMOD_s.png" class="TMOD_logo" alt="Thermomix Vorwerk" onclick="website();">
          <img src="images/cookmate.jpg" class="Cookmate_logo" alt="Cookmate">
        </div>
      </div>
    </header>
    <main class="primary-body">
        <div class="wrapper_text wrapper_text--wide">
          <img class="hero" src="images/TM7_Order.jpg" alt="The all-new Thermomix TM7">
          <div class="card-pad">
          <p class="kicker">Thermomix TM7</p>
          <h1 class="pre_order" onclick="pre_order();">Order now</h1>
          <p class="pre_text">The Thermomix® TM7 has arrived in South Africa! <span class="pre_order_text" onclick="pre_order();">Place your order today!</span><br><br>The TM7 has already won the hearts of home cooks and food lovers around the world. Order yours today and discover why it's changing the way people cook.<br><br>Your new favourite kitchen companion is waiting!</p>
          <div class="container_button"><div class="pre_button" onclick="pre_order();">Order</div></div>
          <div class="grid-container">
            <div class="grid-item"><img src="images/img_tm7_1.png"></div>
            <div class="grid-item"><span style="font-size: 25px;"><br>Time is precious</span><br><br>Thermomix® TM7 is your pressure-off cooker, giving you back a big slice of your life to focus on what matters most. It’s your very own sous chef taking care of preparing, cooking, and even some of the cleaning up! It’s 20+ time-saving appliances in 1 that chops onions in 3 seconds, kneads dough in 2 minutes and ferments yogurt while you catch zzzs, play with the kids, go for a run or chill. It takes fast and easy dinners to next-level with layered cooking – that's your sauce, rice, vegetables and meats all done in one appliance. And it gets meal planning done with just a few taps on the Cookidoo® app.</div>
            <div class="grid-item"><br><br>Described as a second pair of hands in the kitchen, Thermomix<strong>®</strong> can <strong>chop</strong> onions in 3 seconds, <strong>mill</strong> sugar into caster sugar in 10 seconds or knead dough in 2 minutes. And you can really stack up the time savings with <strong>Cookidoo® Guided Cooking</strong>. Your sauce, rice, vegetables and meats can all be cooked to perfection using the one appliance. Combing over 20 appliances in 1, Thermomix® doesn’t just save you time cooking, it even <strong>pre-cleans</strong> itself, all while you do more of what matters most.<br><br>With the all-new TM7, you can enjoy <strong>Open Cooking</strong> mode, combining the joys of traditional cooking with the excellence of <strong>Cookidoo® Guided Cooking</strong>.</div>
            <div class="grid-item"><img src="images/img_tm7_2.png"></div>
            <div class="grid-item"><img src="images/img_tm7_6.png"></div>
            <div class="grid-item"><span style="font-size: 25px;"><br>Cooking for dietary requirements and allergies</span><br><br>Shopping and cooking for allergies, intolerances and dietary requirements can cost you extra time, effort and money. And worst of all, many of your comfort foods and treats come off the menu. Thermomix® TM7 changes that completely.<br><br>It puts a world of cook-from-scratch recipes to suit every dietary need and preference at your fingertips, directly on-screen. Plus, a whole host of time-saving functions and pre-set modes to get easy, healthy dinners on the table and tasty treats back on the menu.</div>
            <div class="grid-item"><span style="font-size: 25px;"><br>Over 100,000 recipes at your fingertips</span><br><br>Cookidoo®is your personal chef delivering thousands of triple-tested recipes straight to the screen of your Thermomix® with step-by-step guided cooking. From cakes and bakes to meatballs using Open Cooking mode, with Thermomix® and Cookidoo® you can swap store-bought for homemade and takeaway for fakeaway. But more than that, it's your meal planner, your shopping list and you can now create your own recipes and scale recipe portion sizes to suit you too. It's time to channel your inner chef!<br><br>Cookidoo® 3-month free trial is included with your Thermomix® TM7 purchase!</div>
            <div class="grid-item"><img src="images/img_tm7_5.png"></div>
          </div>
          <div class="product-video-inner">
            <div class="video-frame">
              <iframe class="video-frame" src="video/int_thermomix_TM7_product-launch_standalone-animation_black .mp4" title="Thermomix® TM7™ - Next-Gen Kitchen Innovation" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen="" data-gtm-yt-inspected-225430092_149="true" id="683538375" data-gtm-yt-inspected-225430092_208="true"></iframe>
            </div>
          </div>
          <div class="product-video-inner">
            <div class="video-frame">
              <iframe class="video-frame" src="//www.youtube.com/embed/UEWKk-gS1U0?rel=0&amp;showinfo=0&amp;vq=720&amp;enablejsapi=1&amp;origin=https%3A%2F%2Fwww.thermomix.com" title="Thermomix® TM7™ - Next-Gen Kitchen Innovation" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen="" data-gtm-yt-inspected-225430092_149="true" id="683538375" data-gtm-yt-inspected-225430092_208="true"></iframe>
            </div>
          </div>
          </div>
        </div>
    </main>

    <script>
      function website() {
        window.location.href = "https://southafrica.vorwerk-thermomix.com/";
      }
      function pre_order() {
        if ( isMobile == '1' ) {
          window.location.href = "po_form.php?c="+consultant;
        } else {
          window.location.href = "po_form.php?c="+consultant; 
        }
      }
    </script>


  </body>
</html>