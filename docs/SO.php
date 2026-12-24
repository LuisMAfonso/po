<?php

include( '../include.php' );

if ( isset( $_GET['t'] )) { $t = $_GET['t'];  } else { $t = ''; };
if ( isset( $_GET['v'] )) { $v = $_GET['v'];  } else { $v = ''; };

    $sql = "SELECT preorderId, rtrim(cusFullname), rtrim(cusStreet), rtrim(cusArea), rtrim(cusCity), cusPostalcode, convert(varchar(10),createStamp,105), cusEmail, vatnumber, compName , rtrim(isnull(Regno,'')), rtrim(cOption)
            FROM preorderCustomer
            WHERE preorderId = ? ";
    $rows_emps = $db->Execute($sql,[$v]);

$fullname = $rows_emps->fields[1];
if ( $rows_emps->fields[9] > '' ) $fullname = $rows_emps->fields[9];
$street   = $rows_emps->fields[2];
$area     = $rows_emps->fields[3];
$city     = $rows_emps->fields[4];
$postalcode = $rows_emps->fields[5];
$ordDate  = $rows_emps->fields[6];
$number   = substr('00000'.$v,-6);
$vatnumber  = $rows_emps->fields[8];
$regno  = $rows_emps->fields[10];
$option  = $rows_emps->fields[11];

$html = '
<html>
<head>
<style>
body {
	font-family: sans-serif;
	font-size: 10pt;
}
p {	margin: 0pt; }
table.items {
	border: 0.0mm solid #000000;
}
td { 
	vertical-align: top; 
	height: 25px;
}
.items td {
	border-left: 0.0mm solid #000000;
	border-right: 0.0mm solid #000000;
}
table thead td { 
	background-color: white;
	text-align: center;
	border-bottom: 0.1mm solid #000000;
	font-variant: small-caps;
	font-weight: bold;
	color: #88BD2F;
}
.odd { 
	background-color: white;
}
.even { 
	background-color: #F5F8EC;
}
.tot { 
	background-color: #88BD2F;
}
.items td.blanktotal {
	background-color: #EEEEEE;
	border: 0.1mm solid #000000;
	background-color: #FFFFFF;
	border: 0mm none #000000;
	border-top: 0.0mm solid #000000;
	border-right: 0.0mm solid #000000;
}
.items td.totals {
	text-align: right;
	border-bottom: 0.0mm solid #000000;
}
.items td.cost {
	text-align: "." center;
}
</style>
</head>
<body>

<!--mpdf
<htmlpageheader name="myheader">
<table width="100%"><tr>
<td width="50%" style="color:#0000BB; float: left; vertical-align: middle;" >
    <img src="./images/TMOD_s.png"  height="50px"/>
</td>
<td width="50%" style="text-align: right; float: right;">
	<img src="./images/cookmate.jpg" height="80px"/>
</td>
</tr></table>
<div style="border-top: 1px solid #e0e0e0; font-size: 7px; margin-top: 30px; font-family: sans-serif;"></div>
</htmlpageheader>

<htmlpagefooter name="myfooter">
<div style="border-top: 1px solid #e0e0e0; font-size: 10px; text-align: center; padding-top: 3mm;">Cookmate  <span style="width: 50px; text-align: center;">&nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;</span>customercare@cookmate.co.za
          <span class="text-slate-300 px-2">&nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;</span>
          083 711 0951
</div>
</htmlpagefooter>

<sethtmlpageheader name="myheader" value="on" show-this-page="1" />
<sethtmlpagefooter name="myfooter" value="on" />
mpdf-->

<table style="font-size: 14px; margin-top: 20px; font-family: sans-serif; justify-items: end; width: 100%; ">
<tbody>
  <tr>
    <td style="text-align: left; ">
      <div>
        <p style="white-space: nowrap; text-align: left; color: #3C3E3D;">Date</p>
        <p style="white-space: nowrap; text-align: left; color: #88BD2F;">'.$ordDate.'</p>
      </div>
    </td>
    <td style="text-align: right; ">
      <div>
        <p style="white-space: nowrap; text-align: right; color: #3C3E3D;">Pro-forma invoice #</p>
        <p style="white-space: nowrap; text-align: right; font-weight: bold; color: #88BD2F;">PFI-'.$number.'</p>
      </div>
    </td>
  </tr>
</tbody>
</table> 

<table width="100%" style="font-family: sans-serif; border-collapse: collapse;" cellpadding="10" >
<tr>
<td width="50%" style="background-color: #F5F8EC; font-family: sans-serif; color: #3C3E3D; line-height: 1.5rem;">                  
	<p style="font-weight: bold;">Cookmate (PTY) Ltd</p>
    <p><b>Reg. No.:</b> 2025/544978/07</p>
	<p><b>VAT No.:</b> 4800323141</p>
	<p>Office 1, Bedford Village Shopping Centre</p>
	<p>Buuren Road & Nicol Road</p>
	<p>Bedfordview</p>
	<p>2007</p>
</td>
<td width="50%" style="background-color: #F5F8EC; font-family: sans-serif; color: #3C3E3D; line-height: 1.5rem;" align="right">
	<p style="font-weight: bold;">'.$fullname.'</p>
    '.($regno > '' ? '<p><b>Reg. No</b> '.$regno.'</p>' : '<p><b>&nbsp;</b></p>').'
    <p><b>VAT No: </b>'.$vatnumber.'</p>
    <p>'.$street.'</p>
    <p>'.$area.'</p>
    <p>'.$city.'</p>
    <p>'.$postalcode.'</p>
    </td>
</tr></table>

<br />

<table class="items" width="100%" style="font-size: 9pt; border: 0px; border-collapse: collapse; font-family: sans-serif; color: #3C3E3D; " cellpadding="8">
<thead>
<tr>
<td align="left" width="45%">Description</td>
<td align="right" width="15%">Price</td>
<td align="right" width="10%">Qty.</td>
<td align="right" width="14%">Disc.</td>
<td align="right" width="16%">Subtotal</td>
</tr>
</thead>
<tbody>
<!-- ITEMS HERE -->
<tr class="odd">
<td align="left">Thermomix TM7</td>
<td align="right">34,495.00</td>
<td align="right">1</td>
<td align="right"></td>
<td align="right">34,495.00</td>
</tr> ';

if ( $option == 'option1' ) {
	$html .= '<tr class="even">
	<td align="left"></td>
	<td align="right"></td>
	<td align="right"></td>
	<td align="right"></td>
	<td align="right"></td>
	</tr>';
} elseif ( $option == 'option2' ) {
	$html .= '<tr class="even">
	<td align="left">TM7 Set Cutter+</td>
	<td align="right">3,900.00</td>
	<td align="right">1</td>
	<td align="right">1,950.00</td>
	<td align="right">1,950.00</td>
	</tr>';
} elseif ( $option == 'option3' ) {
	$html .= '<tr class="even">
	<td align="left">Thermoserver 2L</td>
	<td align="right">1,950.00</td>
	<td align="right">1</td>
	<td align="right">975.00</td>
	<td align="right">975.00</td>
	</tr>';
} 

$html .= '<tr class="odd">
<td align="left"></td>
<td align="right"></td>
<td align="right"></td>
<td align="right"></td>
<td align="right"></td>
</tr>
<tr class="even">
<td align="left"></td>
<td align="right"></td>
<td align="right"></td>
<td align="right"></td>
<td align="right"></td>
</tr>
<tr class="odd">
<td align="left"></td>
<td align="right"></td>
<td align="right"></td>
<td align="right"></td>
<td align="right"></td>
</tr>
<tr class="even">
<td align="left"></td>
<td align="right"></td>
<td align="right"></td>
<td align="right"></td>
<td align="right"></td>
</tr>
<tr class="odd">
<td align="left"></td>
<td align="right"></td>
<td align="right"></td>
<td align="right"></td>
<td align="right"></td>
</tr>
<tr class="even">
<td align="left"></td>
<td align="right"></td>
<td align="right"></td>
<td align="right"></td>
<td align="right"></td>
</tr>
<tr class="odd">
<td align="left"></td>
<td align="right"></td>
<td align="right"></td>
<td align="right"></td>
<td align="right"></td>
</tr>
<!-- END ITEMS HERE -->';

if ( $option == 'option1' ) {
	$html .= '<tr>
	<td class="blanktotal" colspan="3" rowspan="3"></td>
	<td class="totals" style="border-bottom: 0.1mm solid #000000;">Net:</td>
	<td class="totals cost" style="border-bottom: 0.1mm solid #000000;">29,995.65</td>
	</tr>
	<tr>
	<td class="totals">VAT:</td>
	<td class="totals cost">4,499.35</td>
	</tr>
	<tr class="tot">
	<td class="totals" style="color: white;"><b>TOTAL:</b></td>
	<td class="totals cost" style="color: white;"><b>34,495.00</b></td>
	</tr> ';
} elseif ( $option == 'option2' ) {
	$html .= '<tr>
	<td class="blanktotal" colspan="3" rowspan="3"></td>
	<td class="totals" style="border-bottom: 0.1mm solid #000000;">Net:</td>
	<td class="totals cost" style="border-bottom: 0.1mm solid #000000;">31,691.30</td>
	</tr>
	<tr>
	<td class="totals">VAT:</td>
	<td class="totals cost">4,753.70</td>
	</tr>
	<tr class="tot">
	<td class="totals" style="color: white;"><b>TOTAL:</b></td>
	<td class="totals cost" style="color: white;"><b>36,445.00</b></td>
	</tr> ';
} elseif ( $option == 'option3' ) {
	$html .= '<tr>
	<td class="blanktotal" colspan="3" rowspan="3"></td>
	<td class="totals" style="border-bottom: 0.1mm solid #000000;">Net:</td>
	<td class="totals cost" style="border-bottom: 0.1mm solid #000000;">30,843.48</td>
	</tr>
	<tr>
	<td class="totals">VAT:</td>
	<td class="totals cost">4,626.52</td>
	</tr>
	<tr class="tot">
	<td class="totals" style="color: white;"><b>TOTAL:</b></td>
	<td class="totals cost" style="color: white;"><b>35,470.00</b></td>
	</tr> ';
} else {
	$html .= '<tr>
	<td class="blanktotal" colspan="3" rowspan="3"></td>
	<td class="totals" style="border-bottom: 0.1mm solid #000000;">Net:</td>
	<td class="totals cost" style="border-bottom: 0.1mm solid #000000;">29,995.65</td>
	</tr>
	<tr>
	<td class="totals">VAT:</td>
	<td class="totals cost">4,499.35</td>
	</tr>
	<tr class="tot">
	<td class="totals" style="color: white;"><b>TOTAL:</b></td>
	<td class="totals cost" style="color: white;"><b>34,495.00</b></td>
	</tr> ';
} 

$html .= '</tbody>
</table>


<table width="100%" style="font-family: sans-serif; border-collapse: collapse;" cellpadding="10" >
<tr><td></td></tr>
<tr>
<td width="50%" style="font-family: sans-serif; color: #3C3E3D; line-height: 1.5rem;">                  
      <div style="font-family: sans-serif; color: #3C3E3D; line-height: 1.5rem; margin-top: 35px;">
        <p style="font-weight: bold; color: #88BD2F;">PAYMENT DETAILS</p>
        <p><b>Bank:</b> FNB</p>
        <p><b>Account Name:</b> Cookmate (Pty) Ltd</p>
        <p><b>Account Number:</b> 63172739080</p>
        <p><b>Branch Code:</b> 250655</p>
        <p><b>Reference:</b> PFI-'.$number.'</p>
      </div>
</td>
<td width="50%" style="font-family: sans-serif; color: #3C3E3D; line-height: 1.5rem;" align="left">
      <div style="font-family: sans-serif; color: #3C3E3D; line-height: 1.5rem; margin-top: 35px;">
        <p style="font-weight: bold; color: #88BD2F;">&nbsp;</p>
        <p><b>Bank:</b> Investec Bank Limited</p>
        <p><b>Account Name:</b> Cookmate (Pty) Ltd</p>
        <p><b>Account Number:</b> 10014647359</p>
        <p><b>Branch Code:</b> 580105</p>
        <p><b>Reference:</b> PFI-'.$number.'</p>
      </div>
 </td>
</tr></table>

      <div style="font-family: sans-serif; color: #3C3E3D; line-height: 1.5rem; margin-top: 35px;">
        <p style="font-weight: bold; color: #88BD2F;">Notes</p> ';
if ( $option == 'option1' ) {
	$html .= '<p></p>';
} elseif ( $option == 'option2' ) {
	$html .= '<p><b>TM7 bundle promotion: 50% off one TM7 Cutter+ when purchased with a TM7</b></p>';
} else {
	$html .= '<p></p>';
} 
$html .= '</div>

</body>
</html>
';

require_once '../vendor/autoload.php';

$mpdf = new \Mpdf\Mpdf([
	'tempDir' => 'c:/data/temp',
	'margin_left' => 20,
	'margin_right' => 15,
	'margin_top' => 48,
	'margin_bottom' => 25,
	'margin_header' => 10,
	'margin_footer' => 10
]);

$mpdf->SetProtection(array('print'));
$mpdf->SetTitle("Cookmate - Sales order");
$mpdf->SetAuthor("Cookmate");
//$mpdf->SetWatermarkText("Paid");
//$mpdf->showWatermarkText = true;
//$mpdf->watermark_font = 'DejaVuSansCondensed';
//$mpdf->watermarkTextAlpha = 0.1;
$mpdf->SetDisplayMode('fullpage');

$mpdf->WriteHTML($html);

$mpdf->Output();
$fileName = 'c:\data\erp_sa\docs\pfi\pfi_'.$number.'.pdf';
$mpdf->Output($fileName, 'F');

?>