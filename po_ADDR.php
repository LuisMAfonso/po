<?php 
include( 'include.php' );

if ( isset( $_GET['t'] )) { $t = $_GET['t'];  } else { $t = ''; };
if ( isset( $_GET['v'] )) { $v = $_GET['v'];  } else { $v = ''; };
if ( isset( $_GET['s'] )) { $s = $_GET['s'];  } else { $s = ''; };

require 'vendor/autoload.php';

$username = getenv('NOREPLY_USER');
$password = getenv('NOREPLY_PASS');


date_default_timezone_set('Etc/UTC');

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;


$mail = new PHPMailer(true);   
   
    //Server settings
    $mail->SMTPDebug = 0;     
    $mail->Debugoutput = 'html';                              // Enable verbose debug output
    $mail->CharSet = 'UTF-8';                              
    $mail->isSMTP();        
// cookmate
    $mail->Host = 'smtp.cookmate.co.za';                 // Specify main and backup SMTP servers
    $mail->SMTPAuth = TRUE;                               // Enable SMTP authentication
    $mail->Username = $username;                 // SMTP username
    $mail->Password = $password;                           // SMTP password
    $mail->SMTPSecure = 'ssl';                            // Enable TLS encryption, `ssl` also accepted
    $mail->Port = 465;                                     // TCP port to connect to
    $mail->setFrom('no-reply@cookmate.co.za', 'Cookmate');
//    $mail->addBCC('vendas@bimby.pt', 'Bimby Portugal');     // Add a recipient

	$mail->AddEmbeddedImage("images/vch/00.jpg", "i00", "00.jpg");
	$mail->AddEmbeddedImage("images/vch/vorwerk_logob.png", "ivorwerk", "vorwerk_logob.png");

    $email = '';
    $ordId = 0;
    $sql = "SELECT preorderId, rtrim(salesOrder), rtrim(cusFirstname), rtrim(cusFullname), cusStreet, cusArea, cusCity, cusProvince, cusPostalcode, cusPhone, cusNotes, emailTo, uniCode, right(rtrim(preorder),6), adv.advEmail
            FROM preorderAddress pa
            INNER JOIN sdSOheader soh on soh.soHdrId = pa.preorderId
            INNER JOIN entAdvisor adv on adv.advId = soh.soHdrAdvisor
            WHERE preorderId = ? ";
//    $db->debug=1;
    $rows_emps = $db->Execute($sql,[$v]);

    if (!$rows_emps->EOF) {
        $email = $rows_emps->fields[11];
        $ordId = $rows_emps->fields[13];
        $salesOrd = $rows_emps->fields[1];
        $firstName = $rows_emps->fields[2];
        $unicode = $rows_emps->fields[12];
        $name = $rows_emps->fields[3];
        $AdvEmail = $rows_emps->fields[14];
    }

//$email2 = 'hugo.cerqueira@vorwerk.pt';
//$email = 'luis.afonso.home@gmail.com';
$email2 = 'luis.afonso.home@gmail.com';

if ( $t == 'e' && $email > '' ) {

//    $email = $_GET[email];

    try {

      $mail->ClearAddresses();  // each AddAddress add to list
      $mail->ClearCCs();
      $mail->ClearBCCs();
//      $mail->addBCC('vendas@bimby.pt', 'Bimby Portugal');     // Add a recipient

//      $email = 'luis.afonso@vorwerk.pt';
//      $name = $email;
      $mail->addAddress($email, $name);     // Add a recipient
//      $mail->addBCC('hmpfc@hotmail.com', 'Hugo');     // Add a recipient
      $mail->addBCC($email2, 'Luis');     // Add a recipient
      $mail->addBCC('martli@cookmate.co.za', 'Martli');     // Add a recipient
      $mail->addBCC('monica@cookmate.co.za', 'Monica');     // Add a recipient
      $mail->addCC($AdvEmail, $AdvEmail);     // Add a recipient



    //Content
      $mail->isHTML(true);                                  // Set email format to HTML
      $mail->Subject = 'Thermomix® TM7 Orders - Confirm your delivery details';

      $text = '<!DOCTYPE html>
        <!-- saved from url=(0082)https://thermomix-pt.news-mailer.com/i/BKy-qB6xUgisPahG53uKbQE3Ct7Xp5t9AqOrOL0-VnQ -->
        <html xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" lang="en"><head><meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
          <!--[if gte mso 9]><xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><![endif]-->
          
          <meta content="width=device-width, initial-scale=1.0" name="viewport">
          <meta content="telephone=no" name="format-detection">
          <meta content="date=no" name="format-detection">
          <meta content="address=no" name="format-detection">
          <meta content="email=no" name="format-detection">
          <meta content="noindex" name="robots">
          <meta content="never" name="referrer">
          <meta content="IE=edge" http-equiv="X-UA-Compatible">
          <title>Visita Pos-Venda</title>
          <style>
        /*  start CSS interaktiv 5 coupons */
        .karu_g2_tabB,
        .karu_g2_tabcheckB {
        display: none;
        }
        .karu_g2_tabcheckB {
        height:0px;
        visibility:hidden;
        }
        .karu_g2_title1B,
        .karu_g2_title2B,
        .karu_g2_title3B,
        .karu_g2_title4B,
        .karu_g2_title5B{
        box-sizing: border-box;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        display:inline-block;
        border: 2px solid #009A3C;
        cursor: pointer;
        margin: 20px 10px 0 10px;
        background-color: #FFFFFF;
        transition: background-color 1s;
        }
        .karu_g2_tab_startB:checked + span .karu_g2_title1B,
        .karu_g2_tab1B:checked + span .karu_g2_title1B,
        .karu_g2_tab2B:checked + span .karu_g2_title2B,
        .karu_g2_tab3B:checked + span .karu_g2_title3B,
        {
        background-color: #009A3C;
        }
        .karu_g2_tabcheckB:checked + .karu_g2_containerB {
        height:auto !important;
        max-height: none !important;
        overflow: visible !important;
        }
        .karu_g2_slider_boxB {
        display: block;
        width: 800px;
        height: 480px;
        overflow: hidden;
        }
        .karu_g2_slider_wrapperB {
        display: block;
        width: 4000px;
        text-align: left;
        }
        .karu_g2_sliderB {
        display: block;
        width: 100%;
        height: 480px;
        transition: margin 1s;
        }
        .karu_g2_tab1B:checked + span .karu_g2_sliderB {  }
        .karu_g2_tab2B:checked + span .karu_g2_sliderB { margin: 0 0 0 -800px; }
        .karu_g2_tab3B:checked + span .karu_g2_sliderB { margin: 0 0 0 -1600px; }
        .karu_g2_contentB {
        display: block;
        width: 800px;
        float: left;
        }
        .karu_g2_tab_startB:checked + span .karu_g2_contentB {
        width: 800px;
        margin: 0 0 0 0;
        }
        @keyframes ani_karu_g2_slider_wrapper_startB {
        0%   {margin: 0 0 0 0; width: 800px;}
        100% {margin: 0 0 0 0; width: 4000px;}
        }
        .karu_g2_tab_startB:checked ~ span .karu_g2_slider_wrapperB {
        animation-name: ani_karu_g2_slider_wrapper_startB;
        animation-duration: 0.1s;
        animation-iteration-count: 1;
        animation-fill-mode: both;
        }
        @keyframes ani_karu_g2_slider_startB {
        0%   {margin: 0 0 0 0;}
        1%   {margin: 0 0 0 0;}
        20%  {margin: 0 0 0 0;}
        45%  {margin: 0 0 0 -800px;}
        60%  {margin: 0 0 0 -800px;}
        80%  {margin: 0 0 0 -1600px;}
        95%  {margin: 0 0 0 -1600px;}
        100% {margin: 0 0 0 0;}
        }
        .karu_g2_tab_startB:checked ~ span .karu_g2_sliderB {
        animation-name: ani_karu_g2_slider_startB;
        animation-duration: 15s;
        animation-iteration-count: infinite;
        animation-fill-mode: both;
        }
        @keyframes ani_karu_g2_title_startB {
        0%   {background-color: #FFFFFF}
        5%   {background-color: #009A3C;}
        10%  {background-color: #009A3C;}
        15%  {background-color: #FFFFFF}
        100% {background-color: #FFFFFF}
        }
        .karu_g2_tab_startB:checked ~ span .karu_g2_titleB {
        animation-name: ani_karu_g2_title_startB;
        animation-duration: 15s;
        animation-iteration-count: infinite;
        }
        .karu_g2_tab_startB:checked ~ span .karu_g2_title1B { }
        .karu_g2_tab_startB:checked ~ span .karu_g2_title2B { animation-delay: 5s; }
        .karu_g2_tab_startB:checked ~ span .karu_g2_title3B { animation-delay: 10s; }
        .karu_g2_tabcheckB:checked + .karu_g2_fallbackB {
        display:none !important;
        }
        .karu_g2_tabcheckB:checked + .karu_g2_tabhideB {
        display:block !important;
        max-height: none !important;
        height: auto !important;
        }
        .& .karu_g2_tabB:checked + span .karu_g2_contentB {
        display: none;
        height: 0px;
        max-height: 0px;
        overflow: hidden;
        }
        .& .karu_g2_tab_startB:checked + span .karu_g2_content1B,
        .& .karu_g2_tab1B:checked + span .karu_g2_content1B,
        .& .karu_g2_tab2B:checked + span .karu_g2_content2B,
        .& .karu_g2_tab3B:checked + span .karu_g2_content3B
        {
        display: block !important;
        max-height: none !important;
        height: auto !important;
        overflow: visible !important;
        }
        .& .karu_g2_contentB {
        width: 800px !important;
        height: 480px !important;
        }   
        </style>
          <style type="text/css">
                html, body {
                    width: 100%;
                    height: 100%;
                    margin: 0;
                    padding: 0;
                    border: 0;
                    hyphens: none;
                    -moz-hyphens: none;
                    -webkit-hyphens: none;
                    -webkit-text-size-adjust: none;
                    word-break: normal;
                    word-wrap: break-word;
                    overflow-wrap: break-word;
                    -webkit-font-smoothing: antialiased;
                    -moz-osx-font-smoothing: grayscale;
                }
                h1, h2, h3, h4, h5, h6, div, b, u, i, p, br, font, strike, sub, sup, img {
                    padding: 0;
                    margin: 0;
                    border: 0;
                }
                h1, h2, h3, h4, h5, h6 {
                    font-weight: normal;
                }
                img, a img {
                    -ms-interpolation-mode: bicubic;
                    outline: none;
                }
                table, tbody, thead, tfoot, tr, td {
                    padding: 0px;
                    border-collapse: collapse;
                    border-spacing: 0px;
                    mso-table-lspace: 0pt;
                    mso-table-rspace: 0pt;
                    box-sizing: border-box;
                }
                td, p, a, li, blockquote {
                    mso-line-height-rule: exactly;
                }
            a:vistited {color:007a33}
                [office365] table button, [office365] table div {
                    display: block !important;
                }
            </style>
          <style type="text/css">
        a[x-apple-data-detectors] {
        color: inherit !important;
                    text-decoration: none !important;
                    font-size: inherit !important;
                    font-family: inherit !important;
                    font-weight: inherit !important;
                    line-height: inherit !important;
        }
        u + #maileon-body a {
                    color: inherit !important;
                    text-decoration: none !important;
                    font-size: inherit !important;
                    font-family: inherit !important;
                    font-weight: inherit !important;
                    line-height: inherit !important;
        }
        #MessageViewBody a {
                    color: inherit !important;
                    text-decoration: none !important;
                    font-size: inherit !important;
                    font-family: inherit !important;
                    font-weight: inherit !important;
                    line-height: inherit !important;
        }
        </style>
         <style type="text/css">
        html, body {color: #EBEBEB;}
        </style><style type="text/css">
        @media only screen and (max-device-width:800px){
        .mln-floating {max-width:100% !important;width:100% !important;}
        .mln-floating-td {display:inline-block !important;padding-right:0px !important;}
        .m8KRWHzbS5Vpb {padding-bottom:30px}.mdXUQvbLe1aB2 {padding-bottom:30px}}
        </style><style type="text/css">
        .maileon-section-container a.mln-link:visited {color:#FFFFFF !important;text-decoration:underline !important;}
        .maileon-section-container a.mln-link:hover, .maileon-section-container a.mln-link:focus, .maileon-section-container a.mln-link:active {text-decoration:none !important;}
        .mb2452f90-a46a-11ec-8fc0-63f2b3fa66ff a.mln-link:visited {color:#00AC46 !important;}
        .mYktrQ20tlY5c:hover, .mYktrQ20tlY5c:focus, .mYktrQ20tlY5c:active {background-color:#009E3F !important;}
        .m02e8f002-0c19-11ee-b1c5-91c7fa2f0b9f a.mln-link:visited {color:#FFFFFF !important;}
        .m819abe50-a46f-11ec-bb00-c778e2118ba3 a.mln-link:visited {color:#00AC46 !important;}
        @media screen and (-webkit-min-device-pixel-ratio: 0) {
        .mIM6o4nBKr36P {display:inline-table !important;}.m5ag9M7TpDCLR {display:inline-table !important;}.mmE6g9vmsVeJv {display:inline-table !important;}.mIDwfwAkHn1GO {display:inline-table !important;}.mwI7ziXQNPiqV {display:inline-table !important;}}
        </style><style type="text/css">
        @media only screen and (max-device-width: 800px){
        .sc347faqgolpxg {width: 100% !important}
        .maileon-section-container * {font-size:24px !important;}
        h1.maileon-section-container, .maileon-section-container h1, .maileon-section-container h1 * {font-size:30px !important;}
        h2.maileon-section-container, .maileon-section-container h2, .maileon-section-container h2 * {font-size:32px !important;}
        h3.maileon-section-container, .maileon-section-container h3, .maileon-section-container h3 * {font-size:32px !important;}
        h4.maileon-section-container, .maileon-section-container h4, .maileon-section-container h4 * {font-size:36px !important;}
        .m6a988e31-1b15-11ee-8364-dd615d838510 {max-height:none !important;overflow:visible !important;visibility:visible !important;display:table !important;}
        .mY8OPOQNztJEY {max-width:100% !important;width:45% !important;}
        .mbZcetlGK0g6N {padding-bottom:30px !important;border-collapse:separate !important;}
        .mkjQS875BtpqY {padding-bottom:30px !important;border-collapse:separate !important;}
        .mYktrQ20tlY5c {width:80% !important;}
        .mvO9jJWRptWOA {text-decoration:none !important;}
        .mfB6T6Ej7jsBZ {height:60px !important;}
        .mfB6T6Ej7jsBZ, .mfB6T6Ej7jsBZ * {line-height:120% !important}
        .mkmBDPA7uACuk, .mkmBDPA7uACuk * {line-height:120% !important}
        }
        </style><style type="text/css">
        [data-ogsc] .mvO9jJWRptWOA {text-decoration:none !important;}
        </style><style type="text/css">
        @media (prefers-color-scheme: dark) {
        .mvO9jJWRptWOA {text-decoration:none !important;}
        .mfB6T6Ej7jsBZ, .mfB6T6Ej7jsBZ * {line-height:120% !important}
        .mkmBDPA7uACuk, .mkmBDPA7uACuk * {line-height:120% !important}
        }
        </style><style type="text/css">
        @media (prefers-color-scheme: dark) {
        [data-ogsc] .mvO9jJWRptWOA {text-decoration:none !important;}
        [data-ogsc] .mfB6T6Ej7jsBZ, [data-ogsc] .mfB6T6Ej7jsBZ * {line-height:120% !important}
        [data-ogsc] .mkmBDPA7uACuk, [data-ogsc] .mkmBDPA7uACuk * {line-height:120% !important}
        }
        </style><style type="text/css">
        @media only screen and (max-device-width: 800px) {
        [data-ogsc] .sc347faqgolpxg {width: 100% !important}
        [data-ogsc] .mvO9jJWRptWOA {text-decoration:none !important;}
        }
        </style><style type="text/css">
        @media only screen and (max-device-width: 800px) and (prefers-color-scheme: dark) {
        .sc347faqgolpxg {width: 100% !important}
        .mvO9jJWRptWOA {text-decoration:none !important;}
        .mfB6T6Ej7jsBZ, .mfB6T6Ej7jsBZ * {line-height:120% !important}
        .mkmBDPA7uACuk, .mkmBDPA7uACuk * {line-height:120% !important}
        }
        </style><style type="text/css">
        @media only screen and (max-device-width: 800px) and (prefers-color-scheme: dark) {
        [data-ogsc] .sc347faqgolpxg {width: 100% !important}
        [data-ogsc] .mvO9jJWRptWOA {text-decoration:none !important;}
        [data-ogsc] .mfB6T6Ej7jsBZ, [data-ogsc] .mfB6T6Ej7jsBZ * {line-height:120% !important}
        [data-ogsc] .mkmBDPA7uACuk, [data-ogsc] .mkmBDPA7uACuk * {line-height:120% !important}
        }
        </style></head>
         <body id="maileon-body" style="background-color:#EBEBEB;" background="./Voucher 50€ de desconto_files/BKy-qB6xUgisPahG53uKbQE3Ct7Xp5t9AqOrOL0-VnQ">
          <div style="mso-hide:all; display:none!important; height:0; width:0px; max-height:0px; overflow:hidden; line-height:0px; float:left; font-size:0px;">
           ‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;
          </div><img src="./Voucher 50€ de desconto_files/x7KN8-DoH82Jl1AsXRvoKU8yJVVifqxy" alt="" style="width:1px;height:1px;display:block" width="1" height="1">
          <table id="maileon-background" style="background-color:#EBEBEB;mso-table-rspace:0pt;-webkit-text-size-adjust:100%;width:100%;mso-table-lspace:0pt;-ms-text-size-adjust:100%;height:100%;" role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
           <tbody>
            <tr>
             <td style="width:100%" width="100%" valign="top" align="center">
              <table id="maileon-section" role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;-ms-text-size-adjust:100%;-webkit-text-size-adjust:100%;">
               <tbody>
                <tr>
                 <td style="width:100%" width="100%" valign="top" align="center">
                  <table role="presentation" style="background-color:#FFFFFF;width:800px;mso-table-lspace:0pt;-ms-text-size-adjust:100%;mso-table-rspace:0pt;-webkit-text-size-adjust:100%;" width="800" cellspacing="0" cellpadding="0" border="0" class="sc347faqgolpxg maileon-section-container">
                   <tbody>
                    <tr>
                     <td id="maileon-column" valign="top" style="vertical-align:top;font-size:16px;font-family:Arial, Helvetica, sans-serif;line-height:140%;color:#23282A;">
                      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="mso-table-lspace:0pt;mso-table-rspace:0pt;-ms-text-size-adjust:100%;-webkit-text-size-adjust:100%;width:100%;min-width:100%" class="mb2452f90-a46a-11ec-8fc0-63f2b3fa66ff"><tbody><tr><td align="left" width="100%" style="background-color:#EBEBEB;padding:20px;color:#23282A;-webkit-text-size-adjust:100%;width:100%;font-size:13px;-ms-text-size-adjust:100%;font-family:Arial, Helvetica, sans-serif;line-height:140%;mso-line-height-rule:exactly;border-collapse:separate;text-align:center;"></td></tr></tbody></table>
                      <table style="width: 100%" width="100%" cellspacing="0" cellpadding="0" border="0">
                       <tbody>
                        <tr>
                         <td valign="top" style="font-size:16px;font-family:Arial, Helvetica, sans-serif;line-height:140%;color:#23282A;">
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="mso-table-lspace:0pt;mso-table-rspace:0pt;-ms-text-size-adjust:100%;-webkit-text-size-adjust:100%;width:100%;min-width:100%"><tbody><tr><td valign="top" width="100%" style="mso-line-height-rule:exactly;-ms-text-size-adjust:100%;-webkit-text-size-adjust:100%;width:100%;line-height:0px" align="center"><img alt="Voucher 50" src="cid:i00" border="0" style="width:100%;max-width:100%;height:auto;display:block;" width="800"></td></tr></tbody></table>
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="mso-table-lspace:0pt;mso-table-rspace:0pt;-ms-text-size-adjust:100%;-webkit-text-size-adjust:100%;width:100%;min-width:100%"><tbody><tr><td align="left" width="100%" style="color:#23282A;-webkit-text-size-adjust:100%;padding-left:30px;width:100%;font-size:16px;-ms-text-size-adjust:100%;font-family:Arial, Helvetica, sans-serif;line-height:140%;mso-line-height-rule:exactly;border-collapse:separate;text-align:left;padding-right:30px;">

                          <br><b>Dear '.$firstName.',</b><br><br>
                            Thank you! We have received your payment and allocated it to your Thermomix® TM7 order.<br><br>
Your order (<b>#'.$ordId.'</b>), is now our internal sales order (<b>'.$salesOrd.'</b>)<br><br>
We are now preparing your order for delivery.<br><br>
<b>Action Required: Confirm Your Delivery Details</b><br><br>
Please click the button below to confirm your delivery information.<br><br>

                             <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="mso-table-lspace:0pt;mso-table-rspace:0pt;-ms-text-size-adjust:100%;-webkit-text-size-adjust:100%;width:100%;min-width:100%"><tbody><tr><td valign="top" width="100%" style="-webkit-text-size-adjust:100%;padding-left:30px;width:100%;padding-bottom:40px;-ms-text-size-adjust:100%;mso-line-height-rule:exactly;border-collapse:separate;padding-right:30px;" align="center" class="mkjQS875BtpqY"><table role="presentation" cellspacing="0" cellpadding="0" border="0" style="border-radius:4px;background-color:#00AC46;overflow:hidden;mso-table-rspace:0pt;-webkit-text-size-adjust:100%;display:table;mso-table-lspace:0pt;-ms-text-size-adjust:100%;border-collapse:separate;" class="mYktrQ20tlY5c"><tbody><tr><td valign="middle" style="padding-top:0px;color:#FFFFFF;-webkit-text-size-adjust:100%;font-weight:bold;letter-spacing:1px;padding-left:20px;font-size:16px;padding-bottom:0px;-ms-text-size-adjust:100%;line-height:120%;mso-line-height-rule:exactly;font-family:Arial, Helvetica, sans-serif;border-collapse:separate;text-align:center;height:36px;padding-right:20px;" align="center" height="36" class="mfB6T6Ej7jsBZ"><a href="https://app.cookmate.co.za/po/po_deliver.php?c='.$unicode.'" style="font-size:16px;line-height:120%;color:#FFFFFF;font-weight:bold;text-decoration:none;letter-spacing:1px;" target="_blank" rel="noopener noreferrer" class="mvO9jJWRptWOA">Click here to confirm your delivery details</a></td></tr></tbody></table></td></tr></tbody></table>
Please check the following carefully:<br>
&nbsp;&nbsp;&nbsp;&nbsp;•   Full delivery address, including unit or complex number, where applicable<br>
&nbsp;&nbsp;&nbsp;&nbsp;•   Suburb, city and postal code<br>
&nbsp;&nbsp;&nbsp;&nbsp;•   Correct contact number<br>
&nbsp;&nbsp;&nbsp;&nbsp;•   Any additional delivery instructions in the Notes section<br><br>
<b>Important</b>: Please ensure that all information is correct before submitting. Cookmate cannot accept responsibility for delivery delays or additional costs resulting from incorrect or incomplete information supplied by the customer, subject to applicable law.<br><br>
Your order will only be dispatched once your delivery details have been confirmed.<br><br>
Please also familiarise yourself with our <a href="https://southafrica.vorwerk-thermomix.com/terms-and-conditions-2/"><b>[Terms & Conditions]</b></a>, including our delivery, warranty and returns policies.<br><br>
We look forward to getting your Thermomix® TM7 to you!
<br><br>
                          Warm regards<br><b>The Cookmate Team</b><br><i>Official Distributor of Thermomix® in South Africa</i></b><br></td></tr></tbody></table>
                          <!--[if !mso]><!--><table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-height:0px;overflow:hidden;visibility:hidden;mso-table-rspace:0pt;-webkit-text-size-adjust:100%;display:none;mso-table-lspace:0pt;width:100%;-ms-text-size-adjust:100%;min-width:100%;" class="m6a988e31-1b15-11ee-8364-dd615d838510"><tbody><tr><td valign="top" width="100%" style="mso-line-height-rule:exactly;-ms-text-size-adjust:100%;-webkit-text-size-adjust:100%;width:100%;line-height:0px" align="left"><img src="" alt="" title="" border="0" style="display:block;" width="360" class="mY8OPOQNztJEY"></td></tr></tbody></table><!--<![endif]--></td>
                        </tr>
                       </tbody>
                      </table>
<br><br>
            <table style="background-color:#4A4A4A;width:100%;" width="100%" cellspacing="0" cellpadding="0" border="0">
                       <tbody>
                       <tr>
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="mso-table-lspace:0pt;mso-table-rspace:0pt;-ms-text-size-adjust:100%;-webkit-text-size-adjust:100%;width:100%;min-width:100%"><tbody><tr><td align="left" width="100%" style="padding-top:20px;color:#FFFFFF;-webkit-text-size-adjust:100%;padding-left:30px;font-size:16px;padding-bottom:30px;-ms-text-size-adjust:100%;line-height:140%;mso-line-height-rule:exactly;width:100%;font-family:Arial, Helvetica, sans-serif;border-collapse:separate;text-align:center;padding-right:30px;"><a href="" rel="noopener noreferrer" target="_blank" class="image-hyperlink mln-link" style="color:#FFFFFF;text-decoration:underline;"><img alt="Voucher 50" src="cid:ivorwerk" alt="" title="" style="width: 150px;" width="150"></a></td></tr></tbody></table></td></tr>
                       
                       </tbody>
                      </table>
                      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:#EBEBEB;mso-table-rspace:0pt;-webkit-text-size-adjust:100%;mso-table-lspace:0pt;width:100%;-ms-text-size-adjust:100%;min-width:100%;" class="m819abe50-a46f-11ec-bb00-c778e2118ba3"><tbody><tr><td align="left" width="100%" style="padding-top:40px;color:#23282A;-webkit-text-size-adjust:100%;padding-left:20px;font-size:12px;padding-bottom:20px;-ms-text-size-adjust:100%;line-height:140%;mso-line-height-rule:exactly;width:100%;font-family:Arial, Helvetica, sans-serif;border-collapse:separate;text-align:center;padding-right:20px;"><br></td></tr></tbody></table></td>
                    </tr>
                   </tbody>
                  </table></td>
                </tr>
               </tbody>
              </table></td>
            </tr>
           </tbody>
          </table>
        </body></html>';


        $text .= "<table width='500' border=0><tr><td align='center'><img alt='vorwerk' src='cid:ivorwerk'></td></tr></table>   ";
        $text .= '</body>';

        $mail->Body    = $text;
        $mail->AltBody = 'This is the body in plain text for non-HTML mail clients';

        $mail->send();

        $sqlResp = " UPDATE preorderAddress
                     SET emailStamp = getdate()
                     WHERE preorderId = ? ";
        $rows_emps2 = $db->Execute($sqlResp,[$v]);

      } catch (Exception $e) {
      }
}
?>
