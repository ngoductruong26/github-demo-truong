package demo.giadinh.entity;

public class User {
    private String username;
    private String passwordHash;

    public User(String username, String passwordHash) {
        this.username = username;
        this.passwordHash = passwordHash;
    }

    public String getUsername() {
        return username;
    }

    // Bảo mật: Admin không được thấy password
    public UserDTO toAdminDTO() {
        return new UserDTO(this.username, null);
    }
}
