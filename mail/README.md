# Mail backend

This PHP mail service is kept alongside the `pico` frontend project. It receives Contact and Quote form submissions and sends them via PHPMailer over SMTP.

## Local setup

From `C:\Users\User\Downloads\pico\mail` in Command Prompt:

1. Install the PHP dependencies with XAMPP PHP and the local Composer PHAR:

   ```bat
   C:\xampp\php\php.exe -d extension=zip .\composer.phar install
   ```

   This works even when `php` and `composer` are not on Windows PATH. The `-d extension=zip` option enables XAMPP's ZIP extension for this command only.
2. Replace the placeholder values in `.env` with your SMTP host, port, encryption mode (`tls` or `ssl`), username, password, sender address, and recipient address. The current example values will not send email.
   For Gmail, use `smtp.gmail.com`, port `587`, and `tls`. `MAIL_FROM_ADDRESS` is aligned with `SMTP_USERNAME`; use a Google App Password for `SMTP_PASSWORD`, not the regular account password.
3. Start the PHP service from this directory:

   ```bat
   C:\xampp\php\php.exe -S 127.0.0.1:8000 -t public
   ```

4. In a separate terminal, run `npm run dev` from the sibling `pico` directory. Vite proxies requests to `/mail/send-mail.php` to this PHP service.

## Deployment

Use a PHP-enabled host. Run `composer install --no-dev` here and configure the SMTP values in environment variables or a `.env` file outside the public web root. Map the public URL `/mail/send-mail.php` to this directory's `public/send-mail.php`; do not expose this directory's Composer files, `vendor`, or `.env`.

Do not commit `.env` or use the placeholder SMTP values in production.
