import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class GeneratePassword {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        
        String adminPassword = encoder.encode("admin123");
        String refereePassword = encoder.encode("caipan123");
        
        System.out.println("管理员密码 (admin123): " + adminPassword);
        System.out.println("裁判密码 (caipan123): " + refereePassword);
    }
}