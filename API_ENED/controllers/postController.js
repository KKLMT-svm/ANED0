const jwt = require('jsonwebtoken'); 
const bcrypt = require("bcrypt");
const fs = require("fs-extra")

const User = require("../models/User.js");
const Video = require("../models/Videos.js")
const Article = require("../models/Articles.js");
const path = require('path');

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.postArticle = async (req, res) => {
    console.log(1);

    const {content} = req.body;

    const newArticle =  new Article({
      title: "Her",
      summary: "dghdtrghetrglmergfewrfgéwprfgeargerkgedkrghjfeogfdgefagergergehgeherherhergergergergergergergergergrgergergergergergergergerg",
      thumbnail: "https://img.freepik.com/vector-premium/flash-electrico_157999-2822.jpg",
      teacher: "507f191e810c19729de860ea",
      category: "mesmesnes",
      content: content,
      tags: ["teste", "teste1", "teste2"],
      statistics: {
        views: 12,
        coments: 20
      }
    });

    await newArticle.save();
}





/*exports.postVideo = async (req, res) => {
    const {fileName, chunkIndex} = req.body;
    const chunkPath = req.file.path;
    const chunkDir = path.join(__dirname, '..', 'uploads', "videos", "chunk", fileName);
    await fs.ensureDir(chunkDir);
    fs.move(chunkPath, `${chunkDir}/chunk_${chunkIndex}`);
    res.send("chunk uploaded");

    /*const newArticle =  new Article({
      title: "Her",
      summary: "dghdtrghetrglmergfewrfgéwprf´geargerkgedkrghjfeogfdgefagergergehgeherherhergergergergergergergergergrgergergergergergergergerg",
      thumbnail: "https://img.freepik.com/vector-premium/flash-electrico_157999-2822.jpg",
      teacher: "507f191e810c19729de860ea",
      category: "mesmesnes",
      content: content,
      tags: ["teste", "teste1", "teste2"],
      statistics: {
        views: 12,
        coments: 20
      }
    });

    await newArticle.save();*/
//}

exports.postVideo = async (req, res) => {
    const {fileName, chunkIndex} = req.body;
    const chunkPath = req.file.path;
    
    // Cria uma pasta única para este vídeo específico
    // Remove extensão do arquivo para usar como nome da pasta
    //console.log(fileName)
    //const videoFolderName = path.parse(fileName).name;
    //console.log(videoFolderName)
    const chunkDir = path.join(__dirname, '..', 'uploads', 'videos', 'chunks', fileName);
    
    // Garante que o diretório existe
    await fs.ensureDir(chunkDir);
    
    // Move o chunk para a pasta específica do vídeo
    await fs.move(chunkPath, `${chunkDir}/chunk_${chunkIndex}`);
    
    res.json({ 
        message: "Chunk uploaded successfully",
        chunkIndex: chunkIndex,
        videoFolder: fileName

    });
}



exports.finishpostingvideo = async (req, res) => {
  const {fileName, chunksNumber} = req.body

  const newVideo = new Video({
    title: "teste for her",
    description: "teasegspgerapgrpgrtvrsitvópwiepweprrepmrewqpórpqweorqomr[pqeworc[qórqmrcqruthweçdkchweuoiuf",
    localOfStorage: fileName,
    thumbnail: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxITEhUTEhMVFRUXGBcXFxUYFRUVFRgXFRcXGBcVFRYYHSggGBslHRcVITIiJSkrLi4uFyAzODMtNygtLisBCgoKDg0OGxAQGi0lHyYwLS0tKy0tLS0tLTItLS0tLS0tLS0tLS0tLS0tLzAtLS0tLS0tLS0tLSstLS0rLS0tLf/AABEIALcBEwMBIgACEQEDEQH/xAAbAAABBQEBAAAAAAAAAAAAAAAAAgMEBQYBB//EAEAQAAEDAgMGAgcGBQMEAwAAAAEAAhEDIQQSMQVBUWFxgSKRBhMyobHB8CNCUnKC0ZKisuHxQ2LCFFOD4hUkM//EABkBAAIDAQAAAAAAAAAAAAAAAAADAQIEBf/EACoRAAICAQMCBAcBAQAAAAAAAAABAhEDEiExBEETIlHwBSMyYXGh4YHB/9oADAMBAAIRAxEAPwDw5CEIAEIQgAQhCABCEIAEIQgAQhCABCEIAEIQgAQuhqt9j7FfVNgqTyRgrkUnkjBXIg4LDFzgtlRwrKFOP9R7Y/K12vcjyBT3/wAZSwrQ59zrl3HqeCpxjTVqyd5XMnmefeP0o5eTM+o3j9K/ZsNj4Yepaz/uGr3Jp5BPmsF6R4LI82XoFZhGHpOH3c4PUkEe74Ks2vh24mkXgfaN9rmD97rNj1CxdLncMmp8N1+zF0mdwyanw3X7PNgFJoUhqVLq7PLD4rKLWqbhou9r1cHf16uB+jck8im8azencKLHougz4T2S7qQu6kVaE7WpQU0tCdmhOwQhCkkEIQgAQhCABCEIAEIQgAQhCABCEIAEIQgAQgJ1kcPrsoIY3CU1hTrqg/CPf+8rn/UO3EjkLD3KLZFs4KacdhCIJtOkgieiS3Fv/ET1JI8ilUsU4E311m89QdVDsh6hBwx+tFIw2zHuPsnyKepYh26BzDWtPmACrPCUXAZ6mbLEiZ8U2AaTx4jcCUmeVxQjJllFDI2bTpn7RwkataC508Js33mOC0fo/i2/daGtAJ4+yCZJ3mx5cgszVz1ahP4iTbmZsrqqP+nox9948mn5n4dVh6ha4qMnbZh6ha4qMnbZT+kG0XVHm6kejGELnjqqxlMvdPyC23otg8n2rwco0JsHO3NHHnHBW6mccWHTEt1M44cOmJsK+BAoFvAT3AXnY2iaFYxzmbgg6gjgvQ6mNDqTuIaT8j8V5Ztn2y7cuT8Mg5OUZnJ+GQcnKMy+xeFpYpp9V4XgTkmZtJyb51sfNYjF4MsdBUnAbScx4IO9anamEGIptrNHiJIfGmaxDuUz5tK60XLppKL+l/o60HLppKLflf6MxhWQFFxYgqwcMphV+ONytWN3I1Y3cgbVa72teP7qNiKJBTQdCm0XZhB13fsnVp3H1p37EBCXVZCQmoanYIQhAAhCEACEIQAIQhAAhCEACEIQAIQhAAhCEACEpjJVvhdiPcJIAETJIbbjc6c1SeSMeWUnkjDllQGqdgcEXGNN5J0AGpPL/GpVi7BUWC5c68WhoMawSDA03X4DVcfXe7wMBy7mNE6cQB4zvkpTy3wJeZy4HHYoMP2QDR+LVxG6SdOMCNd9kNpOcc1R2XNfM+ZOlwNXW4W6KPXxRpQ1sZolxsSCfuh26ABpvJ4KE2o57pMknUk3PUlLULVi1jtX+zWbFqgvDWS1vvje53Ex2G5RdsVvW1Dw+Q09wT2DaKNHMfaeCBwDdHHqdB35J7Zbg1lSqAC9pYBmvlDs0vA0JkNA1jVYXSm5r8IwulNzX4QvC7NpUmtNZzmuPiyhoccloNyMpN4ncJ4LmI2oXvkWAs1u5rRo0fWqpdpY9xJLiSTvNyed9U1s55c4Sr+A2tc2WWBta5uzebOxB9XUcdBTd0l1mjz+Cw+26t4Wr2k/1dCnT4t9a7mXWaOwHvKxGJqZn34/QSuhxrU5i+hx+ZzIlGnvNgPjwWg2Jtj1ZDRcGzgdHA2gjgs9Wqn+24JuhUuunkxLJGpHTyYlkjUjW7ewQBD2TkeJbx4Fp5g29+9ZjHnxFbLDn1mEnUsdA/8AIP8A0PmsXjmEGFn6Ru3F9jP0bbuL5WxEKVTfCQhdGjo0T6njbO8a/uoJClYN27iCExWbBS47OikdnQ2hCEwYCEIQAIQhAAhCEACEIQAIQhAAhCEACU1soaxW+DwYbGY3/CJLu8iB79RZUnPSik56UPbIwAs5w6DSYEmTuAt10V3XcC3KOXGLCN94AjyTFPThaLnQTMHeSTNk9VxTGDidLjSOh1sFzcknKRy8kpTlZU41zGu8RmPuAQOjju7TwkFVlbaDiCBAB1Aa1s77wJKb2hii9xJ3qOxsrdjx0k2b8eNJJyFtlxV5sjZ5cbDS5JsAOLibBRdmYMucAATJEDeeQVttLFtYBTYfC3WNHOjxO57wOQCTmyNvRETnyNvRENrVgSGtPhaA0HjGpHKST3UjOKeGM/6pAaOApGS89S4tA/NwUDZFMVarQ6cviJjWGtLiAdxOWO6a2xjy+LBoAhrR7LW8Bv1JJJuSSVn0W1D03fv8mfw7ah6bv3+SpxdSSrLYguqY3Kv9jNiOJ+C1Z9oUa8+2OjQ+lzspLB9xrGfwtHxJlYpvtTwv5LY+lhkU3HV1NhI5iWz0IaD3WNxTosOAJ5yAfK6zdCvlpGXoF8tIiVXLlM3SXFdprpdjp1sabY21HUm2OpggiQQNzgbEKRtzZ7KjBWpCGmxGuV3CeBFxPMblQMPgPIgq+9FsRmd6p3sv8B/VoezoPZc/LDQ/Fj25+5zssPDbyx7c/cyNRsGElWO2cOWvNoVcuhCWqNnRhLVFMUx0KZOcc/j/AHUFOUXQUSV7kSje4l7YSVLxbd/G6iKYu0TF2gQhCksCEIQAIQhAAhCEACEIQB0BP0qIiXWHS56fukUzHXz9yUTNyR9dFVlWSqVRs2YO5J+EKa0mSN5u4+89lBw9UA2/i39huTtfHEzJtwm3l7+yTKLbESi2ybWxYaLfp+bo4kj3clVVcSTv+t6YqVidUiVaGNIvDEkdVls3AOqEANJ5D4ngOaYwGDLyAASToBcntvVztHFCkz1TCP8AeQdXcJ/C3TrJ4KmXI70x5F5cjvRHkcxmNbRBZSiYhzxq7iGnc3dbUa6wqE1S4pipVLip2zsOSRZQsaxxt8kLGsUbfJdbIZlp1n7xTgWMTUc2mfFpOVzoG+/BUGMfJWg219m1lEEeAS4D/uOkuni4DK3llhZ51r7937peDdufr7/ovBu3P19/0TTZGuvBaT0cwZqVGgmJNzwABLj5AqhwVAuK2WDaKFE1He09rm0274cC11Q8hcDiUvq8lR0rli+syVHSuWVnpFjPW1CRYEgAcGiA0R0AWYxj5cev+FZY6tYnjYdN8fDuqaoU/psemND+mx6YpDadpNSGhS8PS46DVaZOkapOkLrGGgdz309yuPQwA1hPM+QJAHkqHE1JMq39Ez9q3heekHMewk9llzx+TL8GXqI/Jl+C49OMCJFRoEOk23G2YeZ8iFhyF6Bt584YfmM8oa34yf4VgKmqp8Pk/Cp9hfw6T8Kn2EpVPVJXWarezoMsqrAW9Aq0hWTDb9P/ABVdU1SsfoKx+glCEJo0EIQgAQhCABCEIAEIQgDsolcQgBTXLrnpCFFEUCl4DCl7gACSdALkqMxkrRbLp+rpuqHgWDm57XD3Nknq3ilZp6Y7cis09MduReJrigzIwjMR43Azr9xrhaIiY1MiSAs9WrFxSsXWzFNMCMWPSrfJGLGoq3yO4elJWt2LQ9W01TYiQzQnPGsf7Za6eOXjaq2Rhmw577tbEi4LnOnK21wLEk8GmLkK6o4rMQXZQxhBLQA0Xk5Q0DV2UieV9Fk6mbl5V/pk6mbl5V/pX7ehtR9gL2b+Em5b0aZb2VE0FzlYbWOY5pkOkybGd4IGh39xxSNn0LpmPyYxmPyYy92Fg2Na6rUEsYB4fxOd7LOliTyaVD2rtB1V5LjJ47gBuA3AcFZbeq5PsGQGsMfmfADnOPGZA4AQstXrXgf3PdZ8EfEfiP8Az8e/exnwR8R+I+/H49+9hOMqSPMdvqVXlSKpnTd9SEw0LowVI6UFSHaFOSAna1TcNB7+ZSmeFs7zI7cvNRKjlC3ZC8zEuctH6Mss4i7spAG/xAhxvrAmwvcbgVmwFtPQ3Z5Jz8AY6gEjyt7uKT1clHE2xPWSUcTbHtoH/wCs6fxt7eF/xgfwrDVdVu/SgZKLWje5xPUBoHlJ/iKwb9UvoN4N/cX0G8GziXSF0hO0GSVufBufBMZr5/BQKuqs3NieQ/sqx+qXj3F49xKEITRoIQhAAhCEACELoCAOISxT6eYSxRPLuQFFkWMoUluHJ0BPS49yk0NmOdoJ6EW68O6hzS5KuaXJXtbKssHseo+CGmDvggeZsnaFGnTMucHEfdHsnk5xi3GJtvva0w+IAaar/EZgCBBMTfg0DdzA0lIy5Wl5RGXNJLyiBshlIB1R8bwG+Jx6TAA5z2Kq9qbRLzGjRZrRo0cB++/UpvaGPdUcSTKgZZUYsT+qbthixP6pu2JKkYamSdEgU+Km4NhcQ1oubAa3TpypDpypFqG5KYbIBfD3ng3/AE2+Rzn8zfwpqrWmiQJ8LpPMPEEkcAWMH60ztfFB1V5BkFxMzIPEg8OHKE22BRcdS5wZ0DYeT3OXyPbLGO1vkyRhsm+ff/BqjWEkOEtOo32mCOYk+8b1e7ApxWpxciowd84WYabrU+jdSHh2uRtSoOtOm57QeUgKOq2xsjqlWN0Rds1BneQZAc6J1uTBPxVAHX6yPNWG1H2A6/L9iqthv0v5J2CNRHYI1ASXJbE0UumU9mhkivo3p8yozaZJUvEC8cAB7lM2dQEieNyYgDedeHwStWlWK16Y2NYHZZdc2AuSZgD5ngF6B6KtHq3BugbEmAZJnQaTfyWGxe0S7wizZsB9a81sfRSrkYQ4zcA8jc3PKDP+VzuvU5YrZzPiGuWK2VfptMM4ZT/W6VhivRvSCmKlF0XyuBHRwcHHldrPNefPpwVo+Hy+XXoafh0vlV6CGslSsM2DzTRfGiXhTdbJW0bZW0S8Tofrf/hVTlbOM97eaq6ouq4iuIQhCE4cCEIQAIQhAAugriEALBQu06cqzFCmwHOC46QDAB4aGY3x/dUlKikpUQ8LRLiABJOgU2viWsaWNMkxLtxibNEacz5cYr8ZAIaA0HWJvyJJJjloob3yq6dXJXTq5H6biSrPatTK1tMbhmP5qgaT5ANHY8VB2bSLngDUkATpcxfkndqVQ+o502LnEcYJJHuVJK5pFJK5pehXJbbX9y4XcAkEp48WCrWk4Molw9p5cyZ0aA0uA5uzQeUjeqlqnbQeAGtboBI55r5jzNuwaNyXNW0hc1bSIrnqRTqj1bgTqWx2Dp/4qCSjMraSziP0zdarYfhp1n8KeWN32jg0z2zd4WToarYej9IllXePVPLh0jKezywzyKydY6iY+s2iZvaTrqA03VntSlBVUVpxbxNOHeIEp6g2SBxMeaYT9EK8uBkuB+oZJKdr4jK3IO53nl0/bsuYgAEzx0+PZRqTC90byfeUtJNWKSTVkjAtvn/Dcfm+7+/6Vo8JW9XQfJucgAmdZMGNLAn9PnUVXikxuXUyQSNBMZgCLOJBvuAC7hK2dlQOO4Pnm2RfrnPeEjLHWvt/RGWPiK+39LLZW1wZZUu0gixvcg23WIB6hVm38B6p5i4mx3FV+GfD1s9o4P1tEPiZaDxILQWGeuUHvySpVgyJrhip1gyJrhmBUihr7kVKWWU0191v5R0OUOGtdKxDZGYKPUEHupWHu0j64H5KGq3KtVuiEhOVmQU2mIYnYIQhBIIS8qUHAbgVFkWNhqlUqAF3WG7iek/FIGIjQAdB8yk55M6lQ7IdkulWA9kAf7rlw6GwnoJUfEVpgDQfP/A8k3UduTahR7kKPc4utbKJSmG6sWZb7MaGB1Q7gWjiXOa4COEXdPIb1WV6klTsXUinTaLAguPMl7mz/Cxv0VVlKgrbkKxq25HEIQnDhdMXSqz59w8gB8lynofrX6KQVHcitziEIUkj2G1W69HX5aVQ20YL6GXXaeoH8qw2G1WvwVTLhxxe+RzFNsSeUuIHQrB1qtUc/rlqVET0lwwDzlBDSARPAtB133MLLVAtljXZ6Dp/0yCDydALOxg+fJZLENur9JLy0+xfpJeWn2GFLwftDqPioilYXWeAJ90fEhap8GqfA/iLief+FzBwDfnPQC/fVcpOvHGyaqPi3mlpbULS2odxtYu11ufP6KkbBeM+V2j5Yd5GewMb4MHsqyo+VL2W05hE7tNdbRz4c0Tj5GiZx8jQvG0Cx3w5jcQtFgMafUNv7LiD0cAW/wBL1V7TcHSBFiSBuj7wbynTkOOqdi4gAlrjAcC0kzANi0mN2ZrZ5Ss+SOuCb7GbJHxMab7Ctq4bOS5sXEkAtBkDxeHW8ZrDeqMtgq02mHMcQQQZ/uCPcZ6FQ24knWD1AJ84lPxWoj8NqI1Wbv4pWFdu4hSa9IRad/CQO2uqhQQVdO0MTtDtS4UZzVIrcRofqExmVoloiUJcrqmybEyuFcQpJBdBXEIA6SuIQgAT+FpkuAGpMDqdEwp+yR9o08CHTwDfET5Aqs3SKzdRZ3aj7wDOUNbbTwtAJHIkE91XpyqU2iKpUEFSoEIQFYsOnTqmk5UTahEIEIQpJHsObrTYSpOH/LUEfrY6en/5hZamVf7GqyHUrAvyZSZgVGk5Z5EPeOpB0krL1MbVmXqY2rJrfE1zRMmm8C03YRViOYYQOyzeKarUvI4ggzwII+YhI2lQzD1rR4XEyPwv1LelwRyMbpVMXlYvF5WUSk4XXzHmEy9sJVJ8EFa3ujY90OgpGI1PO/ndKeI6blyJEbxp04KqKoaY1WWzHeMATvAjWXAtB63HRVql0H5RI1Ona/7ImrQZFaE1ahmyHPh3l8LpOMPikb4McJAMJn1iEtgUdi5xpzUGHeC5s8vC5o/mf71Ts1Vnh3TRqA6DKR+acsd2lx/SqveqY9rRTEqtEmtVIMjgmax8t3RJe631vSQ5MSGJDlI2I5fC/wC6ZKXS1CS/VWXJZcgEJMoUkghCEACEIQAIQutCAOKbgbSeDXT3GUfzOao2WFJpv8Dv0iO5M/yx3VJbopLdEWqbpC65cVy6BdCF1uqACpqkrpXEACEIQB0KVQqKIl0yqyVorJWjQY5+ZzX/AI2h5tAz3bUPd7XHva0KTRaHUyCQAW5b2AeKrXAnkQQJ3dlX4J+am5v4fG34PHcZXf8AjKfZW8IaN8nqdPKLDmFicXx6GFxf0+hU42iWkgiCCQRwIsQoiucWz1jMw9poAfJvAs119bQ3jYcZVQ9sLVjdo145WhxplvT52PvjzXaZTdN0fPolixP1yVmWZysL8lxr9J0+W9dJmyacpRKO1XyUgIQrFiyon7F/56f9Nb+yr3FTcG6WPb/tmObXNPwze9Qn6pcVuxcFu/fY4SuIQmDByjqEhyGm66/VQQJQhCkkEIQgAQhCABKa5CEADnJyk6x6f8mriFBA2VxCFJISgIQgAKEIQAIQhAAuhCEATdnVPGB+KW9ngsP9S4MTpy+oQhLpX7+4rSr9/c5SxJBnWxBGkgiD9cUjEt0I0Nx8x2KEKUtyyW5HCW93wHwQhWLCS5dcZQhACEIQpJHcPULSCNQl4sAnMLA7uB3j3hCFHcityOhCFJIJWqEIAShCEAf/2Q==",
    duration: 2312848,
    teacher: "507f191e810c19729de860ea",
    category: "alquimia",
    level: "iniciante",
    chunksNumber: chunksNumber,
    videoSize: 312,
    
  })

  await newVideo.save();











  /*title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  localOfStorage: {
    type: String,
    required: true
  },
  thumbnail: {
    type: String,
    default: 'default-thumbnail.jpg'
  },
  duration: {
    type: Number, // em segundos
    required: true
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    required: true,
  },
  tags: [String],
  level: {
    type: String,
    enum: ['iniciante', 'intermediario', 'avancado'],
    default: 'iniciante'
  },
  chunksNumber: {
    type: Number ,
    required: true
  },
  videoSize: {
    type: Number,
    required: true
  },
  statistics: {
    views: {
      type: Number,
      default: 0
    },
    likes: {
      type: Number,
      default: 0
    },
    comments: {
      type: Number,
      default: 0
    }
  },
  PublicationDate: Date,
}, {
  timestamps: true
});*/
















  
  /*const {fileName ,totalChunks} = req.body;
  const chunksDir = path.join(__dirname, "chunks", fileName);
  const finalPath = path.join(__dirname, "uploads", fileName);
  await fs.ensureDir(path.join(__dirname, "uploads"));
  const writeStream = fs.createWriteStream(finalPath);
  for(let i=0; i<totalChunks; i++){
    const chunkPath = `${chunksDir}/chunk_${i}`
    const data = fs.readFileSync(chunkPath)
    writeStream.write(data)
  }
  writeStream.end()
  await fs.remove(chunksDir)
  res.send("file merdef successfully")*/
}