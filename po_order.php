<?php
include( 'include.php' );


if ( isset( $_GET['t'] )) { $t = $_GET['t'];  } else { $t = 'nrr'; };
if ( isset( $_GET['v'] )) { $v = $_GET['v'];  } else { $v = ''; };
if ( isset( $_GET['r'] )) { $r = $_GET['r'];  } else { $r = ''; };
if ( isset( $_GET['u'] )) { $u = $_GET['u'];  } else { $u = ''; };

$json = file_get_contents('php://input');
$data = json_decode($json);
//$post = getPost();
$user = 'pre_order';

if ( $t == 'f' ) {

    $createDt = date("Y-m-d H:i:s");

    if ( $data->advisorId == 0 ) $data->advisorId = 1;

	$sql = "INSERT INTO preorderCustomer (cusFullname, cusPhone, cusEmail, cusStreet, cusArea, cusCity, cusPostalcode, cusProvince, assignAdvisor, compName, VATnumber, cOption, isDeleted, createStamp, createBy)
				VALUES ( ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ? ) ";
	$db->debug=1;
	$rows_emps = $db->Execute($sql,[$data->cusFullname,$data->cusPhone,$data->cusEmail,$data->cusStreet,$data->cusArea,$data->cusCity,$data->cusPostalcode,$data->cusProvince,$data->advisorId,$data->compName,$data->VATnumber,$data->cOption,$createDt,$user]);

    $sql = "SELECT preorderId, cusEmail 
            FROM preorderCustomer
            WHERE createStamp = ? AND cusEmail = ? ";
    $rows_emps = $db->Execute($sql,[$createDt,$data->cusEmail]);
    $pfi = $rows_emps->fields[0];

    $sql = "UPDATE preorderCustomer SET assignAdvisor = 1
            FROM preorderCustomer
            WHERE assignAdvisor = 0 and isnull(isDeleted,0) = 0 ";
    $rows_emps = $db->Execute($sql);

    $url = "http://localhost/po/docs/SO.php?t=so&v=".$pfi;
    $email = file_get_contents($url);

    $url = "http://localhost/po/po_EMAIL.php?t=e&v=".$pfi;
    $email = file_get_contents($url);
//    echo $email;

    $sql = "UPDATE preorderCustomer SET isDeleted = 1
            FROM preorderCustomer
            where isnull(cusFullname,'') = '' and isnull(cusPhone,'') = '' and isnull([cusEmail],'') = '' and isnull(isDeleted ,0) = 0 ";
    $rows_emps = $db->Execute($sql);
}
if ( $t == 'addr' ) {

    $sql = "UPDATE preorderAddress
            SET cusFullname   = ?, 
                cusStreet     = ?, 
                cusArea       = ?, 
                cusCity       = ?, 
                cusPostalcode = ?, 
                cusProvince   = ?, 
                cusPhone      = ?, 
                cusNotes      = ?,
                answerStamp   = getdate()
            WHERE preorderId = ? ";
    $db->debug=1;
    $rows_emps = $db->Execute($sql,[$data->cusFullname,$data->cusStreet,$data->cusArea,$data->cusCity,$data->cusPostalcode,$data->cusProvince,$data->cusPhone,$data->cusNotes,$data->id]);

//    $url = "http://localhost/po/po_EMAIL.php?t=e&v=".$rows_emps->fields[0];
//    $email = file_get_contents($url);
//    echo $email;
}
if ( $t == 'uni' ) {
    $sql = "SELECT preorderId, cusFullname, cusStreet, cusArea, cusCity, rtrim(cusProvince), rtrim(cusPostalcode), cusPhone, cusNotes, emailTo
            FROM preorderAddress
            WHERE uniCode = ? ";
//    $db->debug=1;
    $rows_emps = $db->Execute($sql,[$u]);

    $dataJson = new stdClass();
    if(!$rows_emps->EOF) {
      $dataJson->id = ($rows_emps->fields[0]);
      $dataJson->cusFullname = ($rows_emps->fields[1]);
      $dataJson->cusStreet = ($rows_emps->fields[2]);
      $dataJson->cusArea = ($rows_emps->fields[3]);
      $dataJson->cusCity = ($rows_emps->fields[4]);
      $dataJson->cusProvince = ($rows_emps->fields[5]);
      $dataJson->cusPostalcode = ($rows_emps->fields[6]);
      $dataJson->cusPhone = ($rows_emps->fields[7]);
      $dataJson->cusNotes = ($rows_emps->fields[8]);
      $dataJson->exist = true;
    } else {
      $dataJson->Id = 0;
      $dataJson->exist = false;
    }
    $myJSON = json_encode($dataJson);
    echo $myJSON;

}

function getPost()
{
    if(!empty($_POST))
    {
        // when using application/x-www-form-urlencoded or multipart/form-data as the HTTP Content-Type in the request
        // NOTE: if this is the case and $_POST is empty, check the variables_order in php.ini! - it must contain the letter P
        return $_POST;
    }

    // when using application/json as the HTTP Content-Type in the request 
    $post = json_decode(file_get_contents('php://input'), true);
    if(json_last_error() == JSON_ERROR_NONE)
    {
        return $post;
    }

    return [];
}
?>

