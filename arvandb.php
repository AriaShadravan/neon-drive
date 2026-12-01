<?php
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { 
    http_response_code(204); 
    exit(0); 
}

$config = require __DIR__ . '/config.php';
$host = $config['host'];
$db = $config['db'];
$user = $config['user'];
$pass = $config['pass'];
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
];

try{
    $pdo = new PDO($dsn, $user, $pass, $options);
}catch(\PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database Connection Failed']);
    exit;
}

$pdo->exec("CREATE TABLE IF NOT EXISTS leaderboard (id INT AUTO_INCREMENT PRIMARY KEY, username VARCHAR(28) NOT NULL UNIQUE, password_hash VARCHAR(255) NOT NULL, score INT DEFAULT 0)");

if($_SERVER['REQUEST_METHOD'] === 'GET') {
    if(isset($_GET['login_user']) && isset($_GET['login_pass'])) {
        $username = trim(strip_tags($_GET['login_user']));
        $password = $_GET['login_pass'];
        if(empty($password) || strlen($password) < 4 || !preg_match('/^[a-zA-Z0-9]{3,28}$/', $username)) {
            http_response_code(400);
            echo json_encode(['error'=>'Username must be 3-28 alphanumeric chars (no spaces). Password min 4 chars.']);
            exit;
        }
        $stmt = $pdo->prepare("SELECT password_hash, score FROM leaderboard WHERE username = ?");
        $stmt->execute([$username]);
        $userRow = $stmt->fetch();
        if($userRow) {
            if(password_verify($password, $userRow['password_hash'])) {
                echo json_encode(['success'=>true, 'action'=>'login', 'score'=>(int)$userRow['score']]);
            }else{
                http_response_code(401);
                echo json_encode(['error'=>'رمز عبور اشتباه است!']);
            }
        }else{
            $hash = password_hash($password, PASSWORD_DEFAULT);
            $insertStmt = $pdo->prepare("INSERT INTO leaderboard (username, password_hash, score) VALUES (?, ?, 0)");
            $insertStmt->execute([$username, $hash]);
            echo json_encode(['success'=>true, 'action'=>'register', 'score'=>0]);
        }
        exit;
    }
    $stmt = $pdo->query("SELECT username, score FROM leaderboard ORDER BY score DESC LIMIT 10");
    $results = $stmt->fetchAll();
    foreach($results as &$row) {
        $row['username'] = htmlspecialchars($row['username'], ENT_QUOTES, 'UTF-8');
        $row['score'] = (int)$row['score'];
    }
    echo json_encode($results);
    exit;
}
if($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = file_get_contents('php://input');
    $newData = json_decode($input, true);
    if(isset($newData['username']) && isset($newData['score']) && isset($newData['password'])) {
        $username = trim(strip_tags($newData['username']));
        $score = filter_var($newData['score'], FILTER_VALIDATE_INT);
        $password = $newData['password'];
        if(preg_match('/^[a-zA-Z0-9]{3,28}$/', $username) && $score !== false && $score >= 0 && !empty($password)) {
            if($score > 5000000) $score = 5000000;
            $stmt = $pdo->prepare("SELECT password_hash, score FROM leaderboard WHERE username = ?");
            $stmt->execute([$username]);
            $existingUser = $stmt->fetch();
            if($existingUser) {
                if(password_verify($password, $existingUser['password_hash'])) {
                    if($score > $existingUser['score']) {
                        $updateStmt = $pdo->prepare("UPDATE leaderboard SET score = ? WHERE username = ?");
                        $updateStmt->execute([$score, $username]);
                    }
                    echo json_encode(['success'=>true]);
                }else{
                    http_response_code(401);
                    echo json_encode(['error'=>'Authentication failed. Incorrect password.']);
                }
            }else{
                http_response_code(404);
                echo json_encode(['error'=>'User not found.']);
            }
        }else{
            http_response_code(400);
            echo json_encode(['error'=>'Invalid data parameters.']);
        }
    }else{
        http_response_code(400);
        echo json_encode(['error'=>'Missing data.']);
    }
}
?>
