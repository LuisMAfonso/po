<?php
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
        
        <div style="margin-top: 1cm; text-align: right; font-family: sans-serif;">
            {DATE jS F Y}
        </div>
    </htmlpageheader>
    
    <htmlpagefooter name="letterfooter2">
        <div style="border-top: 1px solid #000000; font-size: 9pt; text-align: center; padding-top: 3mm; font-family: sans-serif; ">
            Page {PAGENO} of {nbpg}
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

$letter = '<div style="margin-top: 10px;">Dear Sir or Madam,<br />
Contents of your letter...</div>';

require '../vendor/autoload.php';
$mpdf = new \Mpdf\Mpdf(['tempDir' => 'c:/data/temp','mode' => 'utf-8', 'format' => 'A4', 'margin-top' => 10, 'orientation' => 'P']);

$mpdf->WriteHTML($header);
$mpdf->WriteHTML($letter, \Mpdf\HTMLParserMode::HTML_BODY, true, false);
//$mpdf->WriteHTML('<pagebreak page-selector="letterhead" />');
//$mpdf->WriteHTML($letter);
//$mpdf->WriteHTML('<pagebreak page-selector="letterhead" />');
//$mpdf->WriteHTML($letter);

$mpdf->Output();

?>