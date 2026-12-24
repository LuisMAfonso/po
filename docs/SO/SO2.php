<?php
// require composer autoload
require '../vendor/autoload.php';

$header = '<!--mpdf
    <htmlpageheader name="letterheader">
        <table width="100%" style=" font-family: sans-serif;">
            <tr>
                <td width="50%" style="color:#0000BB; ">
                    <img src="./images/TMOD_s.png" height="50px"/>
                 </td>
                <td width="50%" style="text-align: right; vertical-align: top;">
                    <img src="./images/cookmate.jpg" height="70px"/>
                </td>
            </tr>
        </table>
        <div style="border-top: 1px solid #e0e0e0; font-size: 7px; margin-top: 30px; font-family: sans-serif;"></div>
    </htmlpageheader>';
    
$header .= '
    <htmlpagefooter name="letterfooter2">
        <div style="border-top: 1px solid #e0e0e0; font-size: 7px; text-align: center; padding-top: 3mm; font-family: sans-serif; "><table width="100%"><tr><td class="text-xs" align="left">Cookmate (Pty) Ltd
          <span style="font-size: 0.75rem; line-height: 1rem; padding-left: 10px;">|</span>
          customercare@cookmate.co.za
          <span class="text-xs">|</span>
          +27-202-555-0106</td><td align="right"><span class="text-xs">Page {PAGENO} of {nbpg}</span></td></tr></table>
        </div>
    </htmlpagefooter>
mpdf-->

<style>
    @page {
        margin-top: 2.5cm;
        margin-bottom: 2.5cm;
        margin-left: 2cm;
        margin-right: 2cm;
        footer: html_letterfooter2;
        background-color: white;
    }
  
    @page :first {
        margin-top: 8cm;
        margin-bottom: 4cm;
        header: html_letterheader;
        footer: html_letterfooter2;
        resetpagenum: 1;
        background-color: white;
    }
  
    @page letterhead {
        margin-top: 2.5cm;
        margin-bottom: 2.5cm;
        margin-left: 2cm;
        margin-right: 2cm;
        footer: html_letterfooter2;
        background-color: white;
    }
  
    @page letterhead :first {
        margin-top: 8cm;
        margin-bottom: 4cm;
        header: html_letterheader;
        footer: html_letterfooter2;
        resetpagenum: 1;
        background-color: white;
    }

</style>';

$HTML_docnum = '
        <table style="font-size: 14px; margin-top: 20px; font-family: sans-serif; justify-items: end; width: 100%; ">
                    <tbody>
                      <tr>
                      <td style="width: 60%;"></td>
                        <td style="text-align: right; padding-right: 15px;">
                          <div>
                            <p style="white-space: nowrap; color: #94a3b8;">Date</p>
                            <p style="white-space: nowrap; text-align: right; color: #009a3b;">08-11-2025</p>
                          </div>
                        </td>
                        <td style="text-align: right; border-left: 1px solid #e0e0e0; ">
                          <div>
                            <p style="white-space: nowrap; text-align: right; color: #94a3b8;">Sales Order #</p>
                            <p style="white-space: nowrap; text-align: right; font-weight: bold; color: #009a3b;">IOA25-00335</p>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table> ';

$mpdf = new \Mpdf\Mpdf(['tempDir' => 'c:/data/temp','mode' => 'utf-8', 'orientation' => 'P']);



$mpdf->useSubstitutions = true; // optional - just as an example

$mpdf->WriteHTML($header);
$mpdf->WriteHTML($HTML_docnum);

$mpdf->Output();
?>