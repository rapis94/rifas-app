<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
function enviarMail(string $destinatario, string $asunto, string $cuerpoHtml, array $adjuntos = [], string $replyTo = ''): array
{
    $mail = new PHPMailer(true);

    try {
        $mail->isSMTP();
        $mail->Host       = 'smtp.dondominio.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'contacto@vanillasoftworks.com';
        $mail->Password   = '4563-Lemos';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;
        $mail->CharSet    = 'UTF-8';

        $mail->setFrom('contacto@vanillasoftworks.com', 'Vanilla Softworks');
        $mail->addAddress($destinatario);

        if ($replyTo) {
            $mail->addReplyTo($replyTo);
        }

        foreach ($adjuntos as $path) {
            if (file_exists($path)) {
                $mail->addAttachment($path);
            }
        }

        $mail->isHTML(true);
        $mail->Subject = $asunto;
        $mail->Body    = $cuerpoHtml;
        $mail->AltBody = strip_tags($cuerpoHtml);

        $mail->send();
        return ['success' => true];
    } catch (Exception $e) {
        return ['success' => false, 'error' => $mail->ErrorInfo];
    }
}