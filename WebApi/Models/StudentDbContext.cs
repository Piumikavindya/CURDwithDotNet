using Microsoft.EntityFrameworkCore;

namespace WebApi.Models
{
    public class StudentDbContext : DbContext
    {
        public StudentDbContext(DbContextOptions<StudentDbContext> options) : base(options)
        {
        }

       public DbSet<Student> Students { get; set; }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
           optionsBuilder.UseSqlServer("Server=localhost\\SQLEXPRESS;Database=curd;User Id=sa;Password=ppk;TrustServerCertificate=True"); 

        }
    }
}
