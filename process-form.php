<?php
/**
 * Portfolio Contact Form Backend Processor
 * This file handles form submissions from the contact page
 * 
 * Security Notes:
 * - Always validate and sanitize input data
 * - Never trust user input
 * - Use HTTPS in production
 * - Set CORS headers appropriately
 */

// Set content type
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

// Check if request method is POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'status' => 'error',
        'message' => 'Method not allowed. Use POST.'
    ]);
    exit;
}

// Get form data
$name = isset($_POST['name']) ? sanitize_input($_POST['name']) : '';
$email = isset($_POST['email']) ? sanitize_input($_POST['email']) : '';
$phone = isset($_POST['phone']) ? sanitize_input($_POST['phone']) : '';
$subject = isset($_POST['subject']) ? sanitize_input($_POST['subject']) : '';
$budget = isset($_POST['budget']) ? sanitize_input($_POST['budget']) : '';
$message = isset($_POST['message']) ? sanitize_input($_POST['message']) : '';
$subscribe = isset($_POST['subscribe']) ? 1 : 0;

// Validate required fields
$errors = [];

if (empty($name)) {
    $errors[] = 'Name is required';
}

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Valid email is required';
}

if (empty($subject)) {
    $errors[] = 'Subject is required';
}

if (empty($message) || strlen($message) < 10) {
    $errors[] = 'Message must be at least 10 characters';
}

if (strlen($message) > 2000) {
    $errors[] = 'Message must not exceed 2000 characters';
}

// Validate phone if provided
if (!empty($phone) && !preg_match('/^[0-9\s\-\+\(\)]+$/', $phone)) {
    $errors[] = 'Invalid phone number format';
}

// Check for errors
if (!empty($errors)) {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'Validation failed',
        'errors' => $errors
    ]);
    exit;
}

// Prepare email
$to = 'your-email@example.com'; // Update this with your email
$from = 'noreply@yourdomain.com';
$reply_to = $email;

$subject_line = "Portfolio Contact Form: " . htmlspecialchars($subject);

// Create email body
$email_body = create_email_body($name, $email, $phone, $subject, $budget, $message, $subscribe);

// Email headers
$headers = "From: " . $from . "\r\n";
$headers .= "Reply-To: " . $reply_to . "\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";

// Send email
$mail_sent = mail($to, $subject_line, $email_body, $headers);

// Prepare response
if ($mail_sent) {
    // Optional: Store in database
    // store_contact_message($name, $email, $phone, $subject, $budget, $message, $subscribe);
    
    // Optional: Send confirmation email to user
    send_confirmation_email($email, $name);
    
    http_response_code(200);
    echo json_encode([
        'status' => 'success',
        'message' => 'Your message has been sent successfully. I\'ll get back to you soon!'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Failed to send message. Please try again later.'
    ]);
}

exit;

/**
 * Sanitize user input
 */
function sanitize_input($input) {
    // Trim whitespace
    $input = trim($input);
    
    // Remove any PHP tags
    $input = strip_tags($input);
    
    // Escape for HTML
    $input = htmlspecialchars($input, ENT_QUOTES, 'UTF-8');
    
    return $input;
}

/**
 * Create formatted email body
 */
function create_email_body($name, $email, $phone, $subject, $budget, $message, $subscribe) {
    $body = "<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; }
        .container { max-width: 600px; margin: 0 auto; }
        .header { background-color: #2c3e50; color: white; padding: 20px; }
        .content { padding: 20px; background-color: #f9f9f9; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #2c3e50; }
        .value { margin-top: 5px; color: #333; }
        .footer { text-align: center; padding: 10px; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h1>New Portfolio Contact Form Submission</h1>
        </div>
        <div class='content'>
            <div class='field'>
                <div class='label'>Name:</div>
                <div class='value'>" . $name . "</div>
            </div>
            <div class='field'>
                <div class='label'>Email:</div>
                <div class='value'><a href='mailto:" . $email . "'>" . $email . "</a></div>
            </div>";
    
    if (!empty($phone)) {
        $body .= "
            <div class='field'>
                <div class='label'>Phone:</div>
                <div class='value'>" . $phone . "</div>
            </div>";
    }
    
    $body .= "
            <div class='field'>
                <div class='label'>Subject:</div>
                <div class='value'>" . $subject . "</div>
            </div>";
    
    if (!empty($budget)) {
        $body .= "
            <div class='field'>
                <div class='label'>Budget:</div>
                <div class='value'>" . $budget . "</div>
            </div>";
    }
    
    $body .= "
            <div class='field'>
                <div class='label'>Message:</div>
                <div class='value'>" . nl2br($message) . "</div>
            </div>
            <div class='field'>
                <div class='label'>Wants Updates:</div>
                <div class='value'>" . ($subscribe ? 'Yes' : 'No') . "</div>
            </div>
        </div>
        <div class='footer'>
            <p>This email was sent from your portfolio website contact form.</p>
        </div>
    </div>
</body>
</html>";
    
    return $body;
}

/**
 * Send confirmation email to user
 */
function send_confirmation_email($user_email, $user_name) {
    $to = $user_email;
    $subject = 'We received your message';
    $from = 'noreply@yourdomain.com';
    
    $body = "<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; }
        .container { max-width: 600px; margin: 0 auto; }
        .header { background-color: #3498db; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background-color: #f9f9f9; }
        .footer { text-align: center; padding: 10px; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h1>Thank You!</h1>
        </div>
        <div class='content'>
            <p>Hi " . htmlspecialchars($user_name) . ",</p>
            <p>Thank you for reaching out! I've received your message and will get back to you as soon as possible.</p>
            <p>I typically respond within 24-48 hours.</p>
            <p>Best regards,<br>
            Your Name</p>
        </div>
        <div class='footer'>
            <p>&copy; 2024 Your Name. All rights reserved.</p>
        </div>
    </div>
</body>
</html>";
    
    $headers = "From: " . $from . "\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
    
    mail($to, $subject, $body, $headers);
}

/**
 * Store contact message in database (Optional)
 * Uncomment and implement if you want to store messages in a database
 */
/*
function store_contact_message($name, $email, $phone, $subject, $budget, $message, $subscribe) {
    // Database connection
    $pdo = new PDO('mysql:host=localhost;dbname=portfolio', 'user', 'password');
    
    // Prepare statement
    $stmt = $pdo->prepare('INSERT INTO contact_messages 
        (name, email, phone, subject, budget, message, subscribe, created_at) 
        VALUES (?, ?, ?, ?, ?, ?, ?, NOW())');
    
    // Execute
    $stmt->execute([$name, $email, $phone, $subject, $budget, $message, $subscribe]);
}
*/
?>
