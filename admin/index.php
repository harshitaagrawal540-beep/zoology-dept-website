<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Admin Login | Zoology Department</title>
    <link rel="stylesheet" href="style.css">
</head>

<body class="login-page">

    <div class="login-container">
        <h1>Zoology Department</h1>
        <p class="subtitle">Admin Panel Login</p>

        <!-- Login Form -->
        <form action="login.php" method="POST">
            <input type="text" name="username" placeholder="Admin Username" required>
            <input type="password" name="password" placeholder="Password" required>
            <button type="submit">Login</button>
        </form>

        <p class="note">Authorized access only</p>
    </div>

</body>
</html>
