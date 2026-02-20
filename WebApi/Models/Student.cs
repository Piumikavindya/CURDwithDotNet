using System.ComponentModel.DataAnnotations;

namespace WebApi.Models
{
    public class Student
    {
        [Key]
        public int Id { get; set; }

        public string stname { get; set; }

        public string scourse { get; set; }

    }
}
