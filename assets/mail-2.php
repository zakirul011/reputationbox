<?php

    // Only process POST reqeusts.
    if ($_SERVER["REQUEST_METHOD"] == "POST") {
        // Get the form fields and remove whitespace.
        $name = strip_tags(trim($_POST["namerepu"]));
            $name = str_replace(array("\r","\n"),array(" "," "),$name);
        $email = filter_var(trim($_POST["emailrepu"]), FILTER_SANITIZE_EMAIL);
        $phone = trim($_POST["phonerepu"]);
        $message = trim($_POST["messagerepu"]);

        // Check that data was sent to the mailer.
        if ( empty($name) OR empty($message) OR !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            // Set a 400 (bad request) response code and exit.
            http_response_code(400);
            echo "Bitte füllen Sie das Formular aus und versuchen Sie es erneut.";
            exit;
        }

        // Set the recipient email address.
        // FIXME: Update this to your desired email address.
        $recipient = "support@reputationbox.com";

        // Set the email subject.
        $subject = "Nachricht von $name";

        // Build the email content.
        $email_content = "Name: $name\n";
        $email_content = "Email: $email\n";
        $email_content = "Telefon: $phone\n";
        $email_content = "Name: $name\nEmail: $email\nTelefon: $phone\nNachricht: $message\n";

        // Build the email headers.
        $email_headers = "From: $name <$email>";

        // Send the email.
        if (mail($recipient, $subject, $email_content, $email_headers)) {
            // Set a 200 (okay) response code.
            http_response_code(200);
            echo "Danke! Ihre Nachricht wurde gesendet.";
        } else {
            // Set a 500 (internal server error) response code.
            http_response_code(500);
            echo "Hoppla! Etwas ist schief gelaufen und wir konnten Ihre Nachricht nicht senden.";
        }
    }else {
        // Not a POST request, set a 403 (forbidden) response code.
        http_response_code(403);
        echo "Bei Ihrer Übermittlung ist ein Problem aufgetreten. Bitte versuchen Sie es erneut.";
    }

?>